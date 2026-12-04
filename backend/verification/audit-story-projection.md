# Real backend endpoint audit (story-projection)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 40 | — | — | 120 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 40 | — | — | 122 | pass | pass |
| GET /health/ready | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 940 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:41:05.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T09:49:00.000Z | false | 23 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 88 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T09:41:05.000Z | false | 723 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 198 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 289 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 219 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 29 | — | false | 178 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 114 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 358 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 291 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 32 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T09:49:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8t2qfp002iigt4hz4wn0o9 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T09:58:18.944Z | — | 21 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T09:58:18.944Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T09:58:19.001Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8t9aih0001igvgyk0no4e1 | 200 | — | 2026-12-04T09:58:19.001Z | — | 24 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8t9agw000pig1klrlotxld | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 418 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8t9csv000rig1klj8vtb63 | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8t9csv000rig1klj8vtb63 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 287 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1283 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T09:58:25.969Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T09:56:00.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 132 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T09:58:27.176Z | — | 1438 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T09:58:27.176Z | — | 8 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8t9gtk000wig1kj2vgapou | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T09:58:22.220Z | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T09:58:22.220Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T09:56:00.000Z | false | 79 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T09:18:08.230Z | false | 771 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 46 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1071 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 61 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1231 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 80 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 170 | 2026-12-04T09:22:44.000Z | false | 2588 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T08:55:00.000Z | false | 127 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T08:45:00.000Z | false | 74 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 100 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T09:45:00.000Z | true | 149 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T09:45:00.000Z | true | 139 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T09:52:00.000Z | false | 420 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 497 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T09:50:00.000Z | false | 180 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:50:00.000Z | false | 219 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T11:45:00.000Z | false | 249 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T09:48:29.000Z | false | 295 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T09:08:35.484Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T09:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T09:29:49.000Z | false | 2471 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796377800/0/0/0.png | 200 | — | — | — | 183 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:58:39.968Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T09:58:39.968Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T09:58:39.968Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8t9qow0016ig1kiqsxf32y | 200 | — | 2026-12-04T09:58:39.968Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T09:58:41.235Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx8t9ro20003igvgnpzkvxbe/read | 200 | — | 2026-12-04T09:58:41.235Z | — | 25 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:58:41.235Z | false | 28 | pass | pass · Replay strictly after Last-Event-ID 6441 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:58:42.995Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8t9t0z0018ig1kgyerip28 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:58:44.194Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T09:58:46.040Z | false | 50 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T09:58:46.636Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/7742bab6-23bc-4ab1-90ef-fa601fd1c570 | 200 | 0 | 2026-12-04T09:58:46.627Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/f2daa4fe-26d8-47d9-a09d-ac6cc272a387 | 200 | — | 2026-12-04T09:58:46.040Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/7742bab6-23bc-4ab1-90ef-fa601fd1c570/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8t9tya0019ig1kfuccpo8t/home | 200 | — | 2026-12-04T09:58:46.627Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8t9tya0019ig1kfuccpo8t/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8t9tya0019ig1kfuccpo8t/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T09:58:52.055Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8t9tya0019ig1kfuccpo8t/home-commands/claim | 200 | — | — | false | 21 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8t9tya0019ig1kfuccpo8t/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/7742bab6-23bc-4ab1-90ef-fa601fd1c570 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T09:58:55.072Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T09:58:55.072Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8ta2cf001big1kibqy49vk | 200 | 0 | 2026-12-04T09:58:55.072Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8ta2cf001big1kibqy49vk | 200 | — | 2026-12-04T09:58:55.072Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx8ta2cf001big1kibqy49vk/space | 200 | — | 2026-12-04T09:58:55.072Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8ta2cf001big1kibqy49vk/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists | 201 | — | 2026-12-04T09:58:59.299Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists/cmx8ta5lu001dig1k8ejltccr | 200 | — | 2026-12-04T09:58:59.299Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists/cmx8ta5lu001dig1k8ejltccr/items | 201 | — | 2026-12-04T09:59:00.515Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists/cmx8ta5lu001dig1k8ejltccr/items/cmx8ta6jn001fig1kuva8xfsm | 200 | — | 2026-12-04T09:59:00.515Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/notes | 201 | — | 2026-12-04T09:59:01.716Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8ta2cf001big1kibqy49vk/notes/cmx8ta7h0001hig1ktr6serci | 200 | — | 2026-12-04T09:59:01.716Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/reminders | 201 | — | 2026-12-04T09:59:02.920Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8ta2cf001big1kibqy49vk/reminders/cmx8ta8ef001jig1kri6gskw1 | 200 | — | 2026-12-04T09:59:02.920Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx8ta2cf001big1kibqy49vk/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:59:04.723Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx8ta2cf001big1kibqy49vk/devices/cmx8ta9sj001kig1k71hy22a6 | 200 | — | 2026-12-04T09:58:55.072Z | false | 38 | pass | pass |
| GET /api/v1/devices/cmx8ta9sj001kig1k71hy22a6/household | 200 | — | 2026-12-04T09:59:02.920Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8ta9sj001kig1k71hy22a6/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8ta9sj001kig1k71hy22a6/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/devices/cmx8ta9sj001kig1k71hy22a6 | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T09:59:08.356Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/7c84713b-7643-47fd-b5cd-68bbe198d2c3 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T09:59:09.664Z | false | 301 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 175 | pass | pass |
| PATCH /api/v1/me/calendars/connections/21138192-2eed-4135-92c8-92c9d6fd82a7 | 200 | — | 2026-12-04T09:59:09.664Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/21138192-2eed-4135-92c8-92c9d6fd82a7/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/21138192-2eed-4135-92c8-92c9d6fd82a7 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists/cmx8ta5lu001dig1k8ejltccr/items/cmx8ta6jn001fig1kuva8xfsm | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/lists/cmx8ta5lu001dig1k8ejltccr | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/notes/cmx8ta7h0001hig1ktr6serci | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk/reminders/cmx8ta8ef001jig1kri6gskw1 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8ta2cf001big1kibqy49vk | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 45 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 43 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 90 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T09:05:01.289Z | false | 1087 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 48 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T09:59:21.238Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/ffeaf55f-709e-44fc-ac18-bd82717a8690 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T09:59:23.060Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T09:59:23.060Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8tanxw0020ig1kics95i6t/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8t98dc000nig1ke6ffjxfw | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-2caccdb0128f7b28370f | 200 | 1 | 2026-12-04T09:59:18.218Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx8tak7e0004igvglqz6tci2 | 200 | — | 2026-12-04T09:59:18.218Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/users/cmx8tak7e0004igvglqz6tci2 | 200 | — | 2026-12-04T09:59:18.218Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 85 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T09:58:38.572Z | false | 380 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T09:53:09.557Z | false | 17 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T09:58:22.220Z | false | 26 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T09:59:26.082Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 25 | 2026-12-04T09:59:26.097Z | false | 29 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8t98dc000nig1ke6ffjxfw | 200 | 23 | 2026-12-04T09:59:26.141Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 48 | — | false | 26 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:59:26.680Z | — | 25 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T09:59:28.499Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8tas4y0033ig1khag3kgws | 200 | — | 2026-12-04T09:59:28.499Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx8tas4y0033ig1khag3kgws/results | 200 | 0 | 2026-12-04T09:59:28.499Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/experiments/cmx8tas4y0033ig1khag3kgws/events | 202 | — | — | false | 15 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/experiments/cmx8tas4y0033ig1khag3kgws/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T09:59:30.335Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/releases?version=0.0.0-audit.probe62295c7fe62b6e4e | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/releases/cmx8tau01003aig1kzihz7d9c/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8t9emj001kigrssxovn4ib/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/translations | 200 | 1 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8hr805002pig0oy1p5c8om/briefing/audio?lang=et | 200 | — | — | false | 95 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/narration | 200 | — | — | false | 45 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8sui09003bigj8ggvj7s8z/coverage | 200 | 2 | 2026-12-04T09:33:33.000Z | false | 55 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/coverage | 200 | 2 | 2026-12-04T09:33:33.000Z | false | 45 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/news/stories/cmx8sly5x00d3iguwi1jrbowu/summary | 200 | 3 | 2026-12-04T09:30:00.000Z | false | 65 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/story-summary | 200 | 3 | 2026-12-04T09:30:00.000Z | false | 47 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T09:58:22.513Z | false | 16 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/feedback | 201 | — | 2026-12-04T09:59:37.095Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/feature-flags | 200 | 48 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8t98dc000nig1ke6ffjxfw&paired=true&online=true | 200 | 1 | 2026-12-04T09:59:37.699Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8taqqf002yig1ksgmx8d4c | 200 | — | 2026-12-04T09:59:37.699Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T09:59:38.316Z | false | 27 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8tazpo003kig1ktct8cmow | 200 | — | 2026-12-04T09:59:38.316Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8taqqf002yig1ksgmx8d4c | 200 | 1 | 2026-12-04T09:59:38.316Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8tazpo003kig1ktct8cmow | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T09:59:40.129Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T09:59:40.129Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/broadcasts | 200 | 1 | 2026-12-04T09:59:40.129Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8tb141003uig1kcgabfb37 | 204 | — | — | — | 26 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8tak7k0005igvgo2try8s6 | 200 | — | 2026-12-04T09:59:41.346Z | false | 36 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T09:59:41.346Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8tak7k0005igvgo2try8s6 | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T09:59:37.095Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8tak7p0007igvgqep5gapv | 200 | — | 2026-12-04T09:59:18.229Z | false | 25 | pass | pass |
| GET /api/v1/me/devices/cmx8taqqf002yig1ksgmx8d4c/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8taqqf002yig1ksgmx8d4c/log-consents | 201 | — | 2026-12-04T09:59:43.144Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx8taqqf002yig1ksgmx8d4c/log-requests | 202 | — | 2026-12-04T09:59:43.765Z | false | 29 | pass | pass |
| GET /api/v1/admin/devices/cmx8taqqf002yig1ksgmx8d4c/log-requests | 200 | 1 | 2026-12-04T09:59:43.765Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/log-requests | 200 | 1 | 2026-12-04T09:59:43.765Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8taqqf002yig1ksgmx8d4c/log-requests/cmx8tb3x0004eig1k5weggg3n/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8taqqf002yig1ksgmx8d4c/log-requests/cmx8tb3x0004eig1k5weggg3n | 200 | 1 | 2026-12-04T09:59:43.765Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx8taqqf002yig1ksgmx8d4c/log-consents/cmx8tb3fs004aig1krx3r1dek | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 52 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 44 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 67 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 371 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 20 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:59:54.637Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/status | 200 | — | 2026-12-04T09:59:54.637Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T09:59:54.637Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8tbcb1004nig1kb0jjye60 | 200 | — | 2026-12-04T09:59:54.637Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/display-settings | 200 | 11 | — | — | 38 | pass | pass |
| GET /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/feed | 200 | 80 | 2026-12-04T09:59:57.107Z | false | 2644 | pass | pass |
| POST /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/events | 202 | — | — | — | 43 | pass | pass |
| POST /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T10:00:00.351Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/actions | 201 | — | 2026-12-04T10:00:00.958Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/actions | 200 | 1 | 2026-12-04T10:00:00.958Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/actions/cmx8tbh6l0059ig1klq14cx3p/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8tbcb1004nig1kb0jjye60/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 16 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/nL23RkRI61y6 | 302 | — | — | — | 20 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T10:00:02.762Z | false | 47 | pass | pass |
| DELETE /api/v1/me/devices/cmx8tbcb1004nig1kb0jjye60 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 329 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 326 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 134 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T09:52:00.000Z | false | 2527 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=et | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=en | 200 | 5 | — | false | 88 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 219 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1415 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 246 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 286 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 46 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 53 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 379/379. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
