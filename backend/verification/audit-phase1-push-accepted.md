# Real backend endpoint audit (phase1-push-accepted)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 36 | — | — | 132 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 36 | — | — | 79 | pass | pass |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 662 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T02:13:39.000Z | false | 23 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T02:28:38.000Z | false | 25 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 43 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T02:13:39.000Z | false | 939 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 233 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 333 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 14 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 247 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 94 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 118 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 393 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 302 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 53 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T02:28:38.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8dbgyy002tigakjyaqz79t | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T02:34:39.129Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T02:34:39.129Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T02:34:39.189Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8deqj90001igbghpaih5bl | 200 | — | 2026-12-04T02:34:39.189Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8deqhk000ligz8tyxjplzy | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8destb000nigz8hb27l1rj | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8destb000nigz8hb27l1rj | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1183 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T02:34:45.759Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T02:19:09.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T02:34:46.960Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T02:34:46.960Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8dewj3000rigz84bu8exuw | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T02:34:45.015Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T02:34:45.015Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 16 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T02:28:38.000Z | false | 94 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 56 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 51 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 826 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-03T22:45:20.000Z | false | 1124 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 65 | 2026-12-04T00:00:00.000Z | false | 81 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 180 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T01:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T01:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 114 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T02:15:00.000Z | true | 280 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T02:15:00.000Z | true | 171 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T02:04:44.000Z | false | 123 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 521 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T02:20:00.000Z | false | 177 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:30:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T04:30:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T02:24:43.000Z | false | 204 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T02:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T01:02:00.000Z | false | 2091 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796351400/0/0/0.png | 200 | — | — | — | 188 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:34:54.592Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T02:34:54.592Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T02:34:54.592Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8df2f30011igz8fqcrhhql | 200 | — | 2026-12-04T02:34:54.592Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T02:34:55.849Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8df3e00003igbgtoji0d68/read | 200 | — | 2026-12-04T02:34:55.849Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T02:34:55.849Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 5869 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:34:57.610Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8df4qy0013igz8x9ksjcgb | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:34:58.829Z | — | 1010 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T02:35:01.142Z | false | 73 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T02:35:01.756Z | false | 70 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/99abe6cd-cfd4-483c-8f39-1a67a7ff9274 | 200 | 0 | 2026-12-04T02:35:01.746Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/f2da88f6-1e68-4e5c-ab87-244ee71aa042 | 200 | — | 2026-12-04T02:35:01.142Z | false | 34 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/99abe6cd-cfd4-483c-8f39-1a67a7ff9274/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8df5ot0014igz8dfj41eck/home | 200 | — | 2026-12-04T02:35:01.746Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8df5ot0014igz8dfj41eck/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8df5ot0014igz8dfj41eck/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T02:35:07.140Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8df5ot0014igz8dfj41eck/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8df5ot0014igz8dfj41eck/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/99abe6cd-cfd4-483c-8f39-1a67a7ff9274 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T02:35:10.176Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T02:35:10.176Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8dfefz0016igz81dcmhg09 | 200 | 0 | 2026-12-04T02:35:10.176Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8dfefz0016igz81dcmhg09 | 200 | — | 2026-12-04T02:35:10.176Z | false | 34 | pass | pass |
| GET /api/v1/households/cmx8dfefz0016igz81dcmhg09/space | 200 | — | 2026-12-04T02:35:10.176Z | false | 15 | pass | pass |
| GET /api/v1/households/cmx8dfefz0016igz81dcmhg09/invites | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists | 201 | — | 2026-12-04T02:35:14.401Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists/cmx8dfhpd0018igz8n11i4h5o | 200 | — | 2026-12-04T02:35:14.401Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists/cmx8dfhpd0018igz8n11i4h5o/items | 201 | — | 2026-12-04T02:35:15.612Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists/cmx8dfhpd0018igz8n11i4h5o/items/cmx8dfimz001aigz8axz9nfhd | 200 | — | 2026-12-04T02:35:15.612Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/notes | 201 | — | 2026-12-04T02:35:16.819Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8dfefz0016igz81dcmhg09/notes/cmx8dfjki001cigz8fgrzd9bf | 200 | — | 2026-12-04T02:35:16.819Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/reminders | 201 | — | 2026-12-04T02:35:18.025Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8dfefz0016igz81dcmhg09/reminders/cmx8dfki1001eigz80o62ujue | 200 | — | 2026-12-04T02:35:18.025Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx8dfefz0016igz81dcmhg09/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:35:19.829Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8dfefz0016igz81dcmhg09/devices/cmx8dflw5001figz84ogo24j2 | 200 | — | 2026-12-04T02:35:10.176Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx8dflw5001figz84ogo24j2/household | 200 | — | 2026-12-04T02:35:18.025Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8dflw5001figz84ogo24j2/agenda | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8dflw5001figz84ogo24j2/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/devices/cmx8dflw5001figz84ogo24j2 | 204 | — | — | — | 37 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T02:35:23.468Z | false | 45 | pass | pass |
| DELETE /api/v1/me/parcels/b0b66bac-c053-421f-9790-8a8cf7423de0 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T02:35:24.749Z | false | 373 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 264 | pass | pass |
| PATCH /api/v1/me/calendars/connections/1dfb6a39-7b06-44aa-9738-e68e9b836fa8 | 200 | — | 2026-12-04T02:35:24.749Z | false | 32 | pass | pass |
| POST /api/v1/me/calendars/connections/1dfb6a39-7b06-44aa-9738-e68e9b836fa8/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/1dfb6a39-7b06-44aa-9738-e68e9b836fa8 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists/cmx8dfhpd0018igz8n11i4h5o/items/cmx8dfimz001aigz8axz9nfhd | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/lists/cmx8dfhpd0018igz8n11i4h5o | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/notes/cmx8dfjki001cigz8fgrzd9bf | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09/reminders/cmx8dfki1001eigz80o62ujue | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8dfefz0016igz81dcmhg09 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 76 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 96 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T02:05:00.417Z | false | 1188 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 37 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T02:35:36.597Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/787f6371-17b1-4592-84d3-f2c6ed885a95 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T02:35:38.403Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T02:35:38.403Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8dg083001vigz8or65wi0z/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8deoeo000jigz8tleqbzf0 | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-03c61d7926b7cfaea8ad | 200 | 1 | 2026-12-04T02:35:33.581Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx8dfwi40004igbgo9vwdk31 | 200 | — | 2026-12-04T02:35:33.581Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx8dfwi40004igbgo9vwdk31 | 200 | — | 2026-12-04T02:35:33.581Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 90 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T02:34:52.156Z | false | 259 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-04T02:31:59.906Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 15 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T02:35:40.023Z | false | 22 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T02:35:41.417Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-04T02:35:41.429Z | false | 22 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8deoeo000jigz8tleqbzf0 | 200 | 23 | 2026-12-04T02:35:41.467Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 37 | — | false | 19 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:35:42.028Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/feedback | 201 | — | 2026-12-04T02:35:44.448Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/feature-flags | 200 | 37 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8deoeo000jigz8tleqbzf0&paired=true&online=true | 200 | 1 | 2026-12-04T02:35:45.046Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx8dg30s002tigz8qhkcyjze | 200 | — | 2026-12-04T02:35:45.046Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T02:35:45.660Z | false | 28 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8dg5tn0033igz8j13f1jwg | 200 | — | 2026-12-04T02:35:45.660Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8dg30s002tigz8qhkcyjze | 200 | 1 | 2026-12-04T02:35:45.660Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8dg5tn0033igz8j13f1jwg | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T02:35:47.465Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T02:35:47.465Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/broadcasts | 200 | 1 | 2026-12-04T02:35:47.465Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8dg77t003digz897085e5p | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8dfwia0005igbghjn4w8d9 | 200 | — | 2026-12-04T02:35:48.685Z | false | 40 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T02:35:48.685Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8dfwia0005igbghjn4w8d9 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T02:35:44.448Z | false | 33 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8dfwif0007igbg0hy2jfji | 200 | — | 2026-12-04T02:35:33.592Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx8dg30s002tigz8qhkcyjze/log-consents | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/devices/cmx8dg30s002tigz8qhkcyjze/log-consents | 201 | — | 2026-12-04T02:35:50.494Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8dg30s002tigz8qhkcyjze/log-requests | 202 | — | 2026-12-04T02:35:51.106Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx8dg30s002tigz8qhkcyjze/log-requests | 200 | 1 | 2026-12-04T02:35:51.106Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/log-requests | 200 | 1 | 2026-12-04T02:35:51.106Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8dg30s002tigz8qhkcyjze/log-requests/cmx8dga0y003xigz8mat8tzth/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8dg30s002tigz8qhkcyjze/log-requests/cmx8dga0y003xigz8mat8tzth | 200 | 1 | 2026-12-04T02:35:51.106Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8dg30s002tigz8qhkcyjze/log-consents/cmx8dg9jx003tigz8xpkxdrpx | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 33 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 50 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 88 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 548 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 481 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 13 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 42 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:36:02.457Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8dgis90046igz80w602h5n/status | 200 | — | 2026-12-04T02:36:02.457Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T02:36:02.457Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8dgis90046igz80w602h5n | 200 | — | 2026-12-04T02:36:02.457Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx8dgis90046igz80w602h5n/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8dgis90046igz80w602h5n/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx8dgis90046igz80w602h5n/feed | 200 | 80 | 2026-12-04T02:36:04.875Z | false | 3300 | pass | pass |
| POST /api/v1/devices/cmx8dgis90046igz80w602h5n/events | 202 | — | — | — | 69 | pass | pass |
| POST /api/v1/devices/cmx8dgis90046igz80w602h5n/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T02:36:08.774Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8dgis90046igz80w602h5n/actions | 201 | — | 2026-12-04T02:36:09.377Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8dgis90046igz80w602h5n/actions | 200 | 1 | 2026-12-04T02:36:09.377Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8dgis90046igz80w602h5n/actions/cmx8dgo4g0050igz835op64qz/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx8dgis90046igz80w602h5n/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 14 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/I7D-KFesHpYU | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T02:36:11.188Z | false | 57 | pass | pass |
| DELETE /api/v1/me/devices/cmx8dgis90046igz80w602h5n | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 301 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 292 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 104 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T02:13:39.000Z | false | 1786 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 106 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 124 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 252 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 24 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1552 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 915 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 398 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 254 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 27 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 31 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 354/354. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
