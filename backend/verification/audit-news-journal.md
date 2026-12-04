# Real backend endpoint audit (news-journal)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 40 | — | — | 125 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 40 | — | — | 111 | pass | pass |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 1123 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:41:05.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T09:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T09:41:05.000Z | false | 786 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 203 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 294 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 385 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 221 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 238 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 114 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 353 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 286 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T09:45:00.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8sucyq002pigj8b18dxm16 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T09:49:45.026Z | — | 52 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T09:49:45.026Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T09:49:45.133Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8sya0d0001igdkrl6ppooa | 200 | — | 2026-12-04T09:49:45.133Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8sy9xd000ligo81n26ls0k | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8syc95000nigo82iknxdnc | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8syc95000nigo82iknxdnc | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 961 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T09:49:51.448Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T09:41:00.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T09:49:52.651Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T09:49:52.651Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8syft7000rigo8f40ridme | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T09:49:50.028Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T09:49:50.028Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T09:45:14.000Z | false | 73 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T09:18:08.230Z | false | 48 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 43 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1072 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1116 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 82 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 170 | 2026-12-04T09:22:44.000Z | false | 168 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T08:55:00.000Z | false | 118 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T08:45:00.000Z | false | 85 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 98 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T09:45:00.000Z | true | 323 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T09:45:00.000Z | true | 305 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T09:12:50.000Z | false | 100 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 491 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T09:40:00.000Z | false | 177 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:40:00.000Z | false | 200 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T11:45:00.000Z | false | 187 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 207 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T09:39:53.000Z | false | 210 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T09:08:35.484Z | true | 2413 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T09:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T09:29:49.000Z | false | 2261 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:40:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796377200/0/0/0.png | 200 | — | — | — | 192 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:50:03.563Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T09:50:03.563Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T09:50:03.563Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8syo8a0011igo8azc5nixp | 200 | — | 2026-12-04T09:50:03.563Z | — | 164 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T09:50:04.973Z | false | 19 | pass | pass |
| POST /api/v1/me/notifications/cmx8sypbh0003igdkyutbnrjn/read | 200 | — | 2026-12-04T09:50:04.973Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:50:04.973Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 6397 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:50:07.711Z | — | 1144 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8syrfj0013igo8q31c6cdo | 204 | — | — | — | 687 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 163 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:50:08.456Z | — | 53 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 34 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 61 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 87 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T09:50:10.268Z | false | 56 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T09:50:10.970Z | false | 151 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/bd832d95-8c29-4f3e-a6c6-5b93e1d62567 | 200 | 0 | 2026-12-04T09:50:10.959Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/a57d23a9-f42c-4a90-8075-f155472b5104 | 200 | — | 2026-12-04T09:50:10.268Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/bd832d95-8c29-4f3e-a6c6-5b93e1d62567/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 32 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8sys080014igo8fym6e9xk/home | 200 | — | 2026-12-04T09:50:10.959Z | false | 20 | pass | pass |
| POST /api/v1/devices/cmx8sys080014igo8fym6e9xk/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8sys080014igo8fym6e9xk/automations/audit-missing/override | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T09:50:16.291Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8sys080014igo8fym6e9xk/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8sys080014igo8fym6e9xk/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/bd832d95-8c29-4f3e-a6c6-5b93e1d62567 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T09:50:19.313Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T09:50:19.313Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d | 200 | 0 | 2026-12-04T09:50:19.313Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d | 200 | — | 2026-12-04T09:50:19.313Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/space | 200 | — | 2026-12-04T09:50:19.313Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists | 201 | — | 2026-12-04T09:50:23.532Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists/cmx8sz3n00018igo8oe93pxx1 | 200 | — | 2026-12-04T09:50:23.532Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists/cmx8sz3n00018igo8oe93pxx1/items | 201 | — | 2026-12-04T09:50:24.746Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists/cmx8sz3n00018igo8oe93pxx1/items/cmx8sz4kq001aigo8ohsivb0l | 200 | — | 2026-12-04T09:50:24.746Z | false | 36 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/notes | 201 | — | 2026-12-04T09:50:25.947Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/notes/cmx8sz5i2001cigo8dx45i8g0 | 200 | — | 2026-12-04T09:50:25.947Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/reminders | 201 | — | 2026-12-04T09:50:27.161Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/reminders/cmx8sz6ft001eigo8yzjih4wn | 200 | — | 2026-12-04T09:50:27.161Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:50:28.970Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/devices/cmx8sz7u2001figo8sc62bf0u | 200 | — | 2026-12-04T09:50:19.313Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmx8sz7u2001figo8sc62bf0u/household | 200 | — | 2026-12-04T09:50:27.161Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8sz7u2001figo8sc62bf0u/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8sz7u2001figo8sc62bf0u/household/actions | 200 | — | — | false | 64 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/devices/cmx8sz7u2001figo8sc62bf0u | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T09:50:32.609Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/5c6c341e-e22d-4f21-8f99-50d1cfb2fbfa | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T09:50:33.845Z | false | 219 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 180 | pass | pass |
| PATCH /api/v1/me/calendars/connections/61f8fef0-114e-482e-99d9-15d4d0d3c5fe | 200 | — | 2026-12-04T09:50:33.845Z | false | 37 | pass | pass |
| POST /api/v1/me/calendars/connections/61f8fef0-114e-482e-99d9-15d4d0d3c5fe/events | 503 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 3 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 35 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/61f8fef0-114e-482e-99d9-15d4d0d3c5fe | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists/cmx8sz3n00018igo8oe93pxx1/items/cmx8sz4kq001aigo8ohsivb0l | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/lists/cmx8sz3n00018igo8oe93pxx1 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/notes/cmx8sz5i2001cigo8dx45i8g0 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d/reminders/cmx8sz6ft001eigo8yzjih4wn | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8sz0ds0016igo8c0kd0d7d | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 49 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 114 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T09:05:01.289Z | false | 1063 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 48 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 40 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T09:50:45.545Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/aa2fcaff-67a2-4779-8bbb-9ac9643c72b8 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T09:50:47.353Z | false | 21 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T09:50:47.353Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8szm0p001vigo8zpam6oal/label | 200 | — | — | false | 28 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8sy7tb000jigo827204ped | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c912fce85d980d88bc9f | 200 | 1 | 2026-12-04T09:50:42.530Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx8sziaq0004igdkinabwapf | 200 | — | 2026-12-04T09:50:42.530Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/users/cmx8sziaq0004igdkinabwapf | 200 | — | 2026-12-04T09:50:42.530Z | false | 26 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 87 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T09:50:01.786Z | false | 404 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T09:46:37.550Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T09:50:45.022Z | false | 28 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T09:50:50.389Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 24 | 2026-12-04T09:50:50.399Z | false | 25 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8sy7tb000jigo827204ped | 200 | 23 | 2026-12-04T09:50:50.433Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 48 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:50:50.999Z | — | 25 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T09:50:52.815Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8szq8f002yigo8gk3oco4n | 200 | — | 2026-12-04T09:50:52.815Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx8szq8f002yigo8gk3oco4n/results | 200 | 0 | 2026-12-04T09:50:52.815Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx8szq8f002yigo8gk3oco4n/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/experiments/cmx8szq8f002yigo8gk3oco4n/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T09:50:54.675Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/releases?version=0.0.0-audit.probe031353d8c14b987d | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/releases/cmx8szs440035igo88pu740yb/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8sucyq002pigj8b18dxm16/translation?language=et | 200 | — | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing/audio?lang=et | 200 | — | — | false | 97 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 27 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/narration | 200 | — | — | false | 43 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8sui09003bigj8ggvj7s8z/coverage | 200 | 2 | 2026-12-04T09:33:33.000Z | false | 146 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/coverage | 200 | 2 | 2026-12-04T09:33:33.000Z | false | 43 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/news/stories/cmx8sly5x00d3iguwi1jrbowu/summary | 200 | 3 | 2026-12-04T09:30:00.000Z | false | 760 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/story-summary | 200 | 3 | 2026-12-04T09:30:00.000Z | false | 53 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T09:50:02.685Z | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/analytics/events | 202 | — | — | false | 349 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/feedback | 201 | — | 2026-12-04T09:51:03.086Z | false | 799 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/feature-flags | 200 | 48 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8sy7tb000jigo827204ped&paired=true&online=true | 200 | 1 | 2026-12-04T09:51:03.118Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx8szoty002tigo81fnwfk8h | 200 | — | 2026-12-04T09:51:03.118Z | false | 14 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T09:51:03.734Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8szynp003figo80u9xmx07 | 200 | — | 2026-12-04T09:51:03.734Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8szoty002tigo81fnwfk8h | 200 | 1 | 2026-12-04T09:51:03.734Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8szynp003figo80u9xmx07 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T09:51:05.554Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T09:51:05.554Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/broadcasts | 200 | 1 | 2026-12-04T09:51:05.554Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8t002a003pigo8clwcsw2g | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8sziax0005igdktdzrnvm6 | 200 | — | 2026-12-04T09:51:06.759Z | false | 30 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T09:51:06.759Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8sziax0005igdktdzrnvm6 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T09:51:03.086Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8szib30007igdkbev1tzoj | 200 | — | 2026-12-04T09:50:42.543Z | false | 26 | pass | pass |
| GET /api/v1/me/devices/cmx8szoty002tigo81fnwfk8h/log-consents | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/devices/cmx8szoty002tigo81fnwfk8h/log-consents | 201 | — | 2026-12-04T09:51:08.560Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8szoty002tigo81fnwfk8h/log-requests | 202 | — | 2026-12-04T09:51:09.169Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx8szoty002tigo81fnwfk8h/log-requests | 200 | 1 | 2026-12-04T09:51:09.169Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8szoty002tigo81fnwfk8h/log-requests | 200 | 1 | 2026-12-04T09:51:09.169Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8szoty002tigo81fnwfk8h/log-requests/cmx8t02uo0049igo8y7qu0glt/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8szoty002tigo81fnwfk8h/log-requests/cmx8t02uo0049igo8y7qu0glt | 200 | 1 | 2026-12-04T09:51:09.169Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8szoty002tigo81fnwfk8h/log-consents/cmx8t02dr0045igo8087xnl8i | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 27 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 48 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 64 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 376 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 37 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:51:20.045Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/status | 200 | — | 2026-12-04T09:51:20.045Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T09:51:20.045Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8t0b8t004iigo8v2vje0r5 | 200 | — | 2026-12-04T09:51:20.045Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/feed | 200 | 80 | 2026-12-04T09:51:22.482Z | false | 2566 | pass | pass |
| POST /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/events | 202 | — | — | — | 49 | pass | pass |
| POST /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T09:51:25.655Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/actions | 201 | — | 2026-12-04T09:51:26.260Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/actions | 200 | 1 | 2026-12-04T09:51:26.260Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/actions/cmx8t0g1f0054igo8udcpd2o7/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8t0b8t004iigo8v2vje0r5/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 16 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/LJk9OF9nXEOE | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T09:51:28.068Z | false | 46 | pass | pass |
| DELETE /api/v1/me/devices/cmx8t0b8t004iigo8v2vje0r5 | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 290 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 285 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 112 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T09:41:05.000Z | false | 1820 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=et | 200 | 5 | — | false | 110 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=en | 200 | 5 | — | false | 127 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 195 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 202 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1281 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1187 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 223 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 231 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 38 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 39 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 379/379. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
