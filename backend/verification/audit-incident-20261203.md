# Real backend endpoint audit (incident-20261203)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 325 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 300 | pass | pass |
| GET /health/ready | 200 | — | — | — | 423 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2535 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 12 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 8 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-03T20:35:51.000Z | false | 703 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-03T20:38:00.000Z | false | 26 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-09 | false | 27 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-03T21:45:00.000Z | false | 43 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-03 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-03T20:35:51.000Z | false | 910 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 200 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T20:22:00.000Z | false | 347 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 50 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 15 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 13 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 235 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 27 | — | false | 350 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 141 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 424 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 313 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 37 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-03T20:38:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx80y2q50022ig34peytihgm | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-03T20:46:00.885Z | — | 779 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-03T20:46:00.885Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-03T20:46:01.172Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx80ye380001ighg2e55uqtj | 200 | — | 2026-12-03T20:46:01.172Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx80ydv9003tig345za0ou07 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx80yfzn003wig34rueffohx | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx80yfzn003wig34rueffohx | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-09 | true | 1113 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-03T20:46:07.184Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-03T20:27:02.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-03T20:46:08.400Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-03T20:46:08.400Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx80yjo00041ig34zwz2698b | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-03T20:46:05.020Z | — | 9 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-03T20:46:05.020Z | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 8 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 27 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-03T20:38:00.000Z | false | 78 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 21 | 2026-12-03T17:42:52.208Z | false | 45 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 46 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 99 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T17:45:29.000Z | false | 1060 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 48 | 2026-12-03T00:00:00.000Z | false | 54 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 177 | 2026-12-03T19:20:58.000Z | false | 266 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T19:55:00.000Z | false | 104 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T19:45:00.000Z | false | 71 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 112 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-03T20:30:00.000Z | true | 163 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-03T20:45:00.000Z | true | 324 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-03T20:27:02.000Z | false | 112 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-02 | true | 2414 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 2 | 2026-12-03 | true | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-03 | false | 467 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-03T20:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T20:40:00.000Z | false | 252 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-03T22:45:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-06T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-03T20:32:02.000Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T16:59:56.850Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-03T20:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-03T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T20:30:00.000Z | false | 1855 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T20:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796330400/0/0/0.png | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T20:46:16.852Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-03T20:46:16.852Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-03T20:46:16.852Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx80yq6s0045ig34d48n8axx | 200 | — | 2026-12-03T20:46:16.852Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-03T20:46:18.105Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx80yr5l0003ighg007ejr6d/read | 200 | — | 2026-12-03T20:46:18.105Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T20:46:18.105Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 5196 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T20:46:19.879Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx80ysiv0048ig345aoua6w8 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T20:46:21.090Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-03T20:46:23.011Z | false | 129 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-03T20:46:23.521Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f486c740-1173-4257-ac81-4fb5b1a45483 | 200 | 0 | 2026-12-03T20:46:23.514Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/4457fe96-f75c-4e5a-943c-1758d247804c | 200 | — | 2026-12-03T20:46:23.011Z | false | 13 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f486c740-1173-4257-ac81-4fb5b1a45483/switch | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx80ytgh004big347w40kv5v/home | 200 | — | 2026-12-03T20:46:23.514Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx80ytgh004big347w40kv5v/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx80ytgh004big347w40kv5v/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-03T20:46:28.936Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx80ytgh004big347w40kv5v/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx80ytgh004big347w40kv5v/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f486c740-1173-4257-ac81-4fb5b1a45483 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-03T20:46:31.973Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-03T20:46:31.973Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx80z1us004gig34yl0ai4iu | 200 | 0 | 2026-12-03T20:46:31.973Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx80z1us004gig34yl0ai4iu | 200 | — | 2026-12-03T20:46:31.973Z | false | 33 | pass | pass |
| GET /api/v1/households/cmx80z1us004gig34yl0ai4iu/space | 200 | — | 2026-12-03T20:46:31.973Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx80z1us004gig34yl0ai4iu/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/invites/missing | 204 | — | — | — | 15 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists | 201 | — | 2026-12-03T20:46:36.215Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists/cmx80z54m004jig34q9ozh612 | 200 | — | 2026-12-03T20:46:36.215Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists/cmx80z54m004jig34q9ozh612/items | 201 | — | 2026-12-03T20:46:37.418Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists/cmx80z54m004jig34q9ozh612/items/cmx80z622004lig34dz2apktp | 200 | — | 2026-12-03T20:46:37.418Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/notes | 201 | — | 2026-12-03T20:46:38.631Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmx80z1us004gig34yl0ai4iu/notes/cmx80z6zq004nig34g6g5fubv | 200 | — | 2026-12-03T20:46:38.631Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/reminders | 201 | — | 2026-12-03T20:46:39.849Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx80z1us004gig34yl0ai4iu/reminders/cmx80z7xk004pig34f8h2e06e | 200 | — | 2026-12-03T20:46:39.849Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx80z1us004gig34yl0ai4iu/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T20:46:41.651Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx80z1us004gig34yl0ai4iu/devices/cmx80z9bn004rig34pe26t4m2 | 200 | — | 2026-12-03T20:46:31.973Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx80z9bn004rig34pe26t4m2/household | 200 | — | 2026-12-03T20:46:39.849Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx80z9bn004rig34pe26t4m2/agenda | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx80z9bn004rig34pe26t4m2/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/devices/cmx80z9bn004rig34pe26t4m2 | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-03T20:46:45.291Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/a3d0cecd-6307-4c02-b456-3fd289293518 | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-03T20:46:47.564Z | false | 1423 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 285 | pass | pass |
| PATCH /api/v1/me/calendars/connections/3ee767f0-b6ab-44f9-8db2-e7918d9dbf40 | 200 | — | 2026-12-03T20:46:47.564Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/3ee767f0-b6ab-44f9-8db2-e7918d9dbf40/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/3ee767f0-b6ab-44f9-8db2-e7918d9dbf40 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists/cmx80z54m004jig34q9ozh612/items/cmx80z622004lig34dz2apktp | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/lists/cmx80z54m004jig34q9ozh612 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/notes/cmx80z6zq004nig34g6g5fubv | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu/reminders/cmx80z7xk004pig34f8h2e06e | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx80z1us004gig34yl0ai4iu | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-04T22:45:00.000Z | true | 57 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-04 | true | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-04 | true | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-04 | true | 61 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-04T00:15:00.000Z | true | 91 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-03T20:05:02.583Z | false | 1083 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-09T21:00:00.000Z | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 56 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 941 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 295 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 104 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-09T21:00:00.000Z | true | 78 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 50 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 415 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 19 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 6 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 5 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T20:47:06.405Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx80zsf9005aig34e635ppko/status | 200 | — | 2026-12-03T20:47:06.405Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-03T20:47:06.405Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx80zsf9005aig34e635ppko | 200 | — | 2026-12-03T20:47:06.405Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx80zsf9005aig34e635ppko/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx80zsf9005aig34e635ppko/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmx80zsf9005aig34e635ppko/feed | 200 | 80 | 2026-12-03T20:47:08.866Z | true | 3478 | pass | pass |
| POST /api/v1/devices/cmx80zsf9005aig34e635ppko/events | 202 | — | — | — | 82 | pass | pass |
| POST /api/v1/devices/cmx80zsf9005aig34e635ppko/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-03T20:47:12.947Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx80zsf9005aig34e635ppko/actions | 201 | — | 2026-12-03T20:47:13.546Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx80zsf9005aig34e635ppko/actions | 200 | 1 | 2026-12-03T20:47:13.546Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx80zsf9005aig34e635ppko/actions/cmx80zxxm0064ig344nf3b9dz/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx80zsf9005aig34e635ppko/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 6 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 4 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/vh_2TBz7h2rE | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-03T20:47:13.546Z | true | 39 | pass | pass |
| DELETE /api/v1/me/devices/cmx80zsf9005aig34e635ppko | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 295 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 305 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 102 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 89 | 2026-12-03T20:35:51.000Z | false | 1655 | pass | pass |
| GET /api/v1/events/cmx7xd3k8000nig4cce0ppsec/briefing?language=et | 200 | 4 | — | false | 83 | pass | pass |
| GET /api/v1/events/cmx7xd3k8000nig4cce0ppsec/briefing?language=en | 200 | 4 | — | false | 77 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 77 | 2026-12-03T20:46:21.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T20:47:20.000Z | false | 220 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 324 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 932 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1620 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1196 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 456 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 248 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 182 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 1148 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 289/289. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
