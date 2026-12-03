# Real backend endpoint audit (phase1-admin-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 94 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 61 | pass | pass |
| GET /health/ready | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 198 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-03T23:31:49.000Z | true | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-03T23:38:27.000Z | true | 25 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-03T23:38:27.000Z | false | 828 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 189 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 311 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 11 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 239 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 81 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 131 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 365 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-03T23:38:27.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx87e6w30021igxw4e1ail5x | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-03T23:52:34.141Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-03T23:52:34.141Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-03T23:52:34.189Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx87maoc0001ig80f2gyadvp | 200 | — | 2026-12-03T23:52:34.189Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx87man00024ighonuqgersg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx87mcza0027igho4vfb4362 | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx87mcza0027igho4vfb4362 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1030 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-03T23:52:40.628Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-03T23:08:02.000Z | false | 34 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-03T23:52:41.843Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-03T23:52:41.843Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx87mgkz002cigho43w1yjkd | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-03T23:52:40.413Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-03T23:52:40.413Z | false | 17 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 19 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 24 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-03T23:38:27.000Z | false | 92 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 747 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1814 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2556 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T17:37:19.000Z | false | 908 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 57 | 2026-12-03T00:00:00.000Z | false | 762 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 167 | 2026-12-03T19:20:58.000Z | false | 940 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T22:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 104 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-03T23:45:00.000Z | true | 139 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-03T23:45:00.000Z | true | 132 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-03T22:53:37.000Z | false | 88 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 500 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-03T23:40:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:50:00.000Z | false | 182 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T01:45:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-06T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-03T23:39:17.000Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-03T23:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-03T00:00:00.000Z | true | 17 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T23:15:00.000Z | false | 1791 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796341800/0/0/0.png | 200 | — | — | — | 161 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:52:53.706Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-03T23:52:53.706Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-03T23:52:53.706Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx87mpqi002oighodh36gc6w | 200 | — | 2026-12-03T23:52:53.706Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-03T23:52:54.971Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx87mqpn0003ig800vd9xg47/read | 200 | — | 2026-12-03T23:52:54.971Z | — | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T23:52:54.971Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 5436 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 109 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:52:56.730Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx87ms2i002righokj76n5mh | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:52:57.946Z | — | 29 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-03T23:52:59.767Z | false | 42 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-03T23:53:00.368Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/2865d645-a2be-4d80-b4f2-0fa06560b5b4 | 200 | 0 | 2026-12-03T23:53:00.359Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/bf789bb3-79de-470e-a13b-c73ed9359a4d | 200 | — | 2026-12-03T23:52:59.767Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/2865d645-a2be-4d80-b4f2-0fa06560b5b4/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx87mt0a002sighoct8ix5y2/home | 200 | — | 2026-12-03T23:53:00.359Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx87mt0a002sighoct8ix5y2/home/actions | 409 | — | — | — | 27 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx87mt0a002sighoct8ix5y2/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-03T23:53:05.801Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx87mt0a002sighoct8ix5y2/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx87mt0a002sighoct8ix5y2/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/2865d645-a2be-4d80-b4f2-0fa06560b5b4 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-03T23:53:08.839Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-03T23:53:08.839Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx87n1ev0035ighoar5a2qsd | 200 | 0 | 2026-12-03T23:53:08.839Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx87n1ev0035ighoar5a2qsd | 200 | — | 2026-12-03T23:53:08.839Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx87n1ev0035ighoar5a2qsd/space | 200 | — | 2026-12-03T23:53:08.839Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx87n1ev0035ighoar5a2qsd/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists | 201 | — | 2026-12-03T23:53:13.074Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists/cmx87n4oh0038ighoih0s88rc | 200 | — | 2026-12-03T23:53:13.074Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists/cmx87n4oh0038ighoih0s88rc/items | 201 | — | 2026-12-03T23:53:14.289Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists/cmx87n4oh0038ighoih0s88rc/items/cmx87n5m8003aighoyx6cll38 | 200 | — | 2026-12-03T23:53:14.289Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/notes | 201 | — | 2026-12-03T23:53:15.495Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx87n1ev0035ighoar5a2qsd/notes/cmx87n6jr003dighox4z1nm5l | 200 | — | 2026-12-03T23:53:15.495Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/reminders | 201 | — | 2026-12-03T23:53:16.706Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx87n1ev0035ighoar5a2qsd/reminders/cmx87n7he003fighoyikismvx | 200 | — | 2026-12-03T23:53:16.706Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx87n1ev0035ighoar5a2qsd/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 52 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:53:18.522Z | — | 95 | pass | pass |
| PUT /api/v1/households/cmx87n1ev0035ighoar5a2qsd/devices/cmx87n8vt003gigho9apjynvl | 200 | — | 2026-12-03T23:53:08.839Z | false | 229 | pass | pass |
| GET /api/v1/devices/cmx87n8vt003gigho9apjynvl/household | 200 | — | 2026-12-03T23:53:16.706Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx87n8vt003gigho9apjynvl/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx87n8vt003gigho9apjynvl/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/devices/cmx87n8vt003gigho9apjynvl | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-03T23:53:22.169Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/7488a33b-879c-47b3-a3ee-c9edc33fa781 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-03T23:53:23.507Z | false | 419 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 276 | pass | pass |
| PATCH /api/v1/me/calendars/connections/c710a450-a6e2-4076-8f6b-671f9791112a | 200 | — | 2026-12-03T23:53:23.507Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/c710a450-a6e2-4076-8f6b-671f9791112a/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/c710a450-a6e2-4076-8f6b-671f9791112a | 204 | — | — | — | 39 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists/cmx87n4oh0038ighoih0s88rc/items/cmx87n5m8003aighoyx6cll38 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/lists/cmx87n4oh0038ighoih0s88rc | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/notes/cmx87n6jr003dighox4z1nm5l | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd/reminders/cmx87n7he003fighoyikismvx | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx87n1ev0035ighoar5a2qsd | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 125 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-03T23:05:01.087Z | false | 1256 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b9f64c7740ff4bf5a55f | 200 | 1 | 2026-12-03T23:53:32.406Z | false | 13 | pass | pass |
| PATCH /api/v1/admin/users/cmx87njlh0004ig80d43m2dm1 | 200 | — | 2026-12-03T23:53:32.406Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx87njlh0004ig80d43m2dm1 | 200 | — | 2026-12-03T23:53:32.406Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 86 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 30 | 2026-12-03T23:53:30.031Z | false | 25 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-03T23:53:34.218Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-03T23:53:34.229Z | false | 22 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx87m8jx0022ighomy77eo7s | 200 | 13 | 2026-12-03T23:53:34.264Z | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:53:34.816Z | — | 38 | pass | pass |
| POST /api/v1/devices/cmx87nlgg004cigholssouepp/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx87m8jx0022ighomy77eo7s&paired=true&online=true | 200 | 1 | 2026-12-03T23:53:36.636Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx87nlgg004cigholssouepp | 200 | — | 2026-12-03T23:53:36.636Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-03T23:53:37.246Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx87nnby004lighodsdiio7a | 200 | — | 2026-12-03T23:53:37.246Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx87nlgg004cigholssouepp | 200 | 1 | 2026-12-03T23:53:37.246Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx87nnby004lighodsdiio7a | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-03T23:53:39.064Z | false | 26 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-03T23:53:39.064Z | false | 24 | pass | pass |
| GET /api/v1/devices/cmx87nlgg004cigholssouepp/broadcasts | 200 | 1 | 2026-12-03T23:53:39.064Z | false | 10 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx87noqg004vighos0izrt65 | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx87njlm0005ig802yfbtiqd | 200 | — | 2026-12-03T23:53:40.267Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-03T23:53:40.267Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx87njlm0005ig802yfbtiqd | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 1 | 2026-12-03T23:53:32.415Z | false | 30 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx87njlq0007ig80uckrhbum | 200 | — | 2026-12-03T23:53:32.415Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx87nlgg004cigholssouepp/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx87nlgg004cigholssouepp/log-consents | 201 | — | 2026-12-03T23:53:42.079Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx87nlgg004cigholssouepp/log-requests | 202 | — | 2026-12-03T23:53:42.691Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx87nlgg004cigholssouepp/log-requests | 200 | 1 | 2026-12-03T23:53:42.691Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx87nlgg004cigholssouepp/log-requests | 200 | 1 | 2026-12-03T23:53:42.691Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx87nlgg004cigholssouepp/log-requests/cmx87nrj6005gighou71wausx/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx87nlgg004cigholssouepp/log-requests/cmx87nrj6005gighou71wausx | 200 | 1 | 2026-12-03T23:53:42.691Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx87nlgg004cigholssouepp/log-consents/cmx87nr26005cigho7y3riist | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 30 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 48 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 18 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 76 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 420 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 11 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:53:53.606Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx87nzyd005righok701u86w/status | 200 | — | 2026-12-03T23:53:53.606Z | — | 11 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-03T23:53:53.606Z | false | 8 | pass | pass |
| PATCH /api/v1/me/devices/cmx87nzyd005righok701u86w | 200 | — | 2026-12-03T23:53:53.606Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx87nzyd005righok701u86w/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx87nzyd005righok701u86w/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx87nzyd005righok701u86w/feed | 200 | 80 | 2026-12-03T23:53:56.064Z | true | 2869 | pass | pass |
| POST /api/v1/devices/cmx87nzyd005righok701u86w/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx87nzyd005righok701u86w/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-03T23:53:59.539Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx87nzyd005righok701u86w/actions | 201 | — | 2026-12-03T23:54:00.176Z | — | 57 | pass | pass |
| GET /api/v1/devices/cmx87nzyd005righok701u86w/actions | 200 | 1 | 2026-12-03T23:54:00.176Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx87nzyd005righok701u86w/actions/cmx87o50w006sighoyh06ag99/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx87nzyd005righok701u86w/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/Pf0CSQXCPk99 | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:15:00.000Z | false | 52 | pass | pass |
| DELETE /api/v1/me/devices/cmx87nzyd005righok701u86w | 204 | — | — | — | 40 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 297 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 309 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 96 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 94 | 2026-12-03T23:38:27.000Z | false | 1881 | pass | pass |
| GET /api/v1/events/cmx7xd3lh001aig4cudnpp126/briefing?language=et | 200 | 4 | — | false | 81 | pass | pass |
| GET /api/v1/events/cmx7xd3lh001aig4cudnpp126/briefing?language=en | 200 | 4 | — | false | 81 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 208 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1388 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 36 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 409 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 43 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 32 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 326/326. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
