# Real backend endpoint audit (phase2-ranking)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 40 | — | — | 121 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 40 | — | — | 116 | pass | pass |
| GET /health/ready | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2535 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 12 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 10 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:12:50.000Z | true | 31 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T09:12:50.000Z | true | 23 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 62 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T09:15:13.000Z | false | 797 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 205 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T05:26:00.000Z | false | 306 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 56 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 13 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 410 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 223 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 29 | — | false | 150 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 354 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 288 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T09:12:50.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8rs3x50058ig3wmgheivd6 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T09:30:41.316Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T09:30:41.316Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T09:30:41.371Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8s9rh70001ighsv8djb7l6 | 200 | — | 2026-12-04T09:30:41.371Z | — | 24 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8s9rfo001sigxc1p99ifp0 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8s9trm001uigxcvfp4oa17 | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8s9trm001uigxcvfp4oa17 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1058 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T09:30:47.871Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T09:00:00.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T09:30:49.074Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T09:30:49.074Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8s9xf6001yigxc5ohtq5do | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T09:30:45.011Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T09:30:45.011Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T09:15:13.000Z | false | 75 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-04T06:34:55.847Z | false | 824 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1692 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2516 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1128 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 1693 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 167 | 2026-12-04T08:48:11.000Z | false | 2630 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T08:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T08:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 109 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T09:30:00.000Z | true | 315 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T09:30:00.000Z | true | 636 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T09:12:50.000Z | false | 113 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 544 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T09:20:00.000Z | false | 265 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:30:00.000Z | false | 246 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T11:30:00.000Z | false | 224 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 207 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T09:20:53.000Z | false | 825 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T09:08:35.484Z | true | 2413 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T09:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T08:54:10.000Z | false | 1774 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796376600/0/0/0.png | 200 | — | — | — | 195 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:31:08.446Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T09:31:08.446Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T09:31:08.446Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8sacda002digxcjg5agz3o | 200 | — | 2026-12-04T09:31:08.446Z | — | 17 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T09:31:09.712Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8sadcg0003ighswf23doh4/read | 200 | — | 2026-12-04T09:31:09.712Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:31:09.712Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 6355 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:31:11.485Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8saepo002figxcy03x8wfm | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:31:12.700Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T09:31:14.536Z | false | 48 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T09:31:15.133Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/fe094b98-b68e-454c-93f6-6b28884e9cee | 200 | 0 | 2026-12-04T09:31:15.125Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/053efed7-0dd3-44f1-9f7c-c59eb7c5bbc7 | 200 | — | 2026-12-04T09:31:14.536Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/fe094b98-b68e-454c-93f6-6b28884e9cee/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8safng002gigxcib3akhov/home | 200 | — | 2026-12-04T09:31:15.125Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8safng002gigxcib3akhov/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8safng002gigxcib3akhov/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T09:31:20.542Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8safng002gigxcib3akhov/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8safng002gigxcib3akhov/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/fe094b98-b68e-454c-93f6-6b28884e9cee | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T09:31:23.567Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T09:31:23.567Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8sao1a002iigxcx9dj2yo0 | 200 | 0 | 2026-12-04T09:31:23.567Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8sao1a002iigxcx9dj2yo0 | 200 | — | 2026-12-04T09:31:23.567Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/space | 200 | — | 2026-12-04T09:31:23.567Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists | 201 | — | 2026-12-04T09:31:27.803Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists/cmx8saray002kigxcyvd1m2wc | 200 | — | 2026-12-04T09:31:27.803Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists/cmx8saray002kigxcyvd1m2wc/items | 201 | — | 2026-12-04T09:31:29.009Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists/cmx8saray002kigxcyvd1m2wc/items/cmx8sas8h002migxcjjuhu5ml | 200 | — | 2026-12-04T09:31:29.009Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/notes | 201 | — | 2026-12-04T09:31:30.213Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/notes/cmx8sat5w002oigxcba56gwdf | 200 | — | 2026-12-04T09:31:30.213Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/reminders | 201 | — | 2026-12-04T09:31:31.421Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/reminders/cmx8sau3g002qigxcn055rtoi | 200 | — | 2026-12-04T09:31:31.421Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:31:33.223Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/devices/cmx8savhi002rigxcurjikjir | 200 | — | 2026-12-04T09:31:23.567Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8savhi002rigxcurjikjir/household | 200 | — | 2026-12-04T09:31:31.421Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8savhi002rigxcurjikjir/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8savhi002rigxcurjikjir/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/devices/cmx8savhi002rigxcurjikjir | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T09:31:36.875Z | false | 52 | pass | pass |
| DELETE /api/v1/me/parcels/289cacbc-1b14-43e9-88f9-4c733686ca65 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T09:31:38.097Z | false | 218 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 163 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0bef4398-e48d-48fd-80c0-040b0e9fa077 | 200 | — | 2026-12-04T09:31:38.097Z | false | 31 | pass | pass |
| POST /api/v1/me/calendars/connections/0bef4398-e48d-48fd-80c0-040b0e9fa077/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0bef4398-e48d-48fd-80c0-040b0e9fa077 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists/cmx8saray002kigxcyvd1m2wc/items/cmx8sas8h002migxcjjuhu5ml | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/lists/cmx8saray002kigxcyvd1m2wc | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/notes/cmx8sat5w002oigxcba56gwdf | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0/reminders/cmx8sau3g002qigxcn055rtoi | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8sao1a002iigxcx9dj2yo0 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 46 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 86 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T09:05:01.289Z | false | 1075 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 48 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 6 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T09:31:49.770Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/df785795-58f9-4358-b21e-037815a9b88a | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T09:31:51.577Z | false | 22 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T09:31:51.577Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8sb9nd0037igxc2nu2dy2j/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8s9pc7001qigxc7aa1m8s4 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-67d0111d7c07576dd4a9 | 200 | 1 | 2026-12-04T09:31:46.760Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx8sb5xk0004ighsf2jj35fw | 200 | — | 2026-12-04T09:31:46.760Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx8sb5xk0004ighsf2jj35fw | 200 | — | 2026-12-04T09:31:46.760Z | false | 26 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 81 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T09:31:07.743Z | false | 334 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T09:30:00.222Z | false | 17 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T09:31:50.006Z | false | 28 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T09:31:54.596Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 23 | 2026-12-04T09:31:54.610Z | false | 28 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8s9pc7001qigxc7aa1m8s4 | 200 | 23 | 2026-12-04T09:31:54.649Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 48 | — | false | 23 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:31:55.191Z | — | 22 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T09:31:57.025Z | false | 31 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8sbduo004aigxcjukxfopo | 200 | — | 2026-12-04T09:31:57.025Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx8sbduo004aigxcjukxfopo/results | 200 | 0 | 2026-12-04T09:31:57.025Z | false | 29 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/experiments/cmx8sbduo004aigxcjukxfopo/events | 202 | — | — | false | 15 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/experiments/cmx8sbduo004aigxcjukxfopo/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T09:31:58.850Z | false | 30 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/releases?version=0.0.0-audit.probe1bed916974f9f3ef | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/releases/cmx8sbfpm004higxcjp2o2700/seen | 404 | — | — | — | 83 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8rs3x50058ig3wmgheivd6/translation?language=et | 200 | — | — | false | 14 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/translations | 200 | 1 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8ruyjc0066ig3wcwyjuigi/briefing/audio?lang=et | 200 | — | — | false | 107 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 22 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/narration | 200 | — | — | false | 47 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 6 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8ruyjc0066ig3wcwyjuigi/coverage | 200 | 11 | 2026-12-04T02:21:36.000Z | false | 80 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/coverage | 200 | 11 | 2026-12-04T02:21:36.000Z | false | 50 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/news/stories/cmx8qtl5i00jmig7weiwfhmdp/summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 58 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/story-summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 46 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T09:16:54.019Z | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/feedback | 201 | — | 2026-12-04T09:32:05.589Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/feature-flags | 200 | 48 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8s9pc7001qigxc7aa1m8s4&paired=true&online=true | 200 | 1 | 2026-12-04T09:32:06.196Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8sbcfq0045igxc7jqo5ldg | 200 | — | 2026-12-04T09:32:06.196Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T09:32:06.813Z | false | 27 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8sblel004rigxc8rans3ez | 200 | — | 2026-12-04T09:32:06.813Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8sbcfq0045igxc7jqo5ldg | 200 | 1 | 2026-12-04T09:32:06.813Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8sblel004rigxc8rans3ez | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T09:32:08.630Z | false | 35 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T09:32:08.630Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/broadcasts | 200 | 1 | 2026-12-04T09:32:08.630Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8sbmt20051igxc3yv4hnjq | 204 | — | — | — | 26 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8sb5xq0005ighsgoce0scn | 200 | — | 2026-12-04T09:32:09.828Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T09:32:09.828Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8sb5xq0005ighsgoce0scn | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T09:32:05.589Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8sb5xv0007ighs3j0zsq3l | 200 | — | 2026-12-04T09:31:46.772Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx8sbcfq0045igxc7jqo5ldg/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8sbcfq0045igxc7jqo5ldg/log-consents | 201 | — | 2026-12-04T09:32:11.633Z | false | 19 | pass | pass |
| POST /api/v1/admin/devices/cmx8sbcfq0045igxc7jqo5ldg/log-requests | 202 | — | 2026-12-04T09:32:12.290Z | false | 70 | pass | pass |
| GET /api/v1/admin/devices/cmx8sbcfq0045igxc7jqo5ldg/log-requests | 200 | 1 | 2026-12-04T09:32:12.290Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/log-requests | 200 | 1 | 2026-12-04T09:32:12.290Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8sbcfq0045igxc7jqo5ldg/log-requests/cmx8sbpmq005ligxcpo4nkjb1/result | 200 | — | — | false | 40 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8sbcfq0045igxc7jqo5ldg/log-requests/cmx8sbpmq005ligxcpo4nkjb1 | 200 | 1 | 2026-12-04T09:32:12.290Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8sbcfq0045igxc7jqo5ldg/log-consents/cmx8sbp4g005higxce7uy7x54 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 27 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 52 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 70 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 417 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 18 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:32:23.122Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/status | 200 | — | 2026-12-04T09:32:23.122Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T09:32:23.122Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8sbxzm005uigxcgdxz72ul | 200 | — | 2026-12-04T09:32:23.122Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/display-settings | 200 | 11 | — | — | 33 | pass | pass |
| GET /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/feed | 200 | 80 | 2026-12-04T09:32:25.581Z | true | 2870 | pass | pass |
| POST /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/events | 202 | — | — | — | 43 | pass | pass |
| POST /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T09:32:29.057Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/actions | 201 | — | 2026-12-04T09:32:29.662Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/actions | 200 | 1 | 2026-12-04T09:32:29.662Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/actions/cmx8sc31a006kigxcjks4j3kn/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8sbxzm005uigxcgdxz72ul/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/ytAVdHILd5x- | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T09:32:31.468Z | false | 47 | pass | pass |
| DELETE /api/v1/me/devices/cmx8sbxzm005uigxcgdxz72ul | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 293 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 282 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 298 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 113 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T09:15:13.000Z | false | 1856 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=et | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=en | 200 | 5 | — | false | 96 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 215 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1325 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 32 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 228 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 221 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 36 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 39 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 379/379. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
