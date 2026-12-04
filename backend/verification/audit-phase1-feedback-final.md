# Real backend endpoint audit (phase1-feedback-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 31 | — | — | 131 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 31 | — | — | 90 | pass | pass |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 342 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 15 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 9 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 25 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:41:55.000Z | false | 34 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 25 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 71 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 22 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 74 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 1110 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 233 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 345 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 57 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 182 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 250 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 99 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 132 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 421 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 324 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 26 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:41:55.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx89p4do002eigrwkdjq3jev | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T00:57:37.763Z | — | 18 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T00:57:37.763Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T00:57:37.831Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx89xyqu0001ig7grf90nwu3 | 200 | — | 2026-12-04T00:57:37.831Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx89xyoz003lig00o40gzxci | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 16 | pass | pass |
| PUT /api/v1/me/portfolio/cmx89y10x003oig0044zprhbk | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx89y10x003oig0044zprhbk | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1190 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T00:57:44.415Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:34:57.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T00:57:45.628Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T00:57:45.628Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx89y4rf003tig0094sqys4l | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T00:57:45.007Z | — | 17 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T00:57:45.007Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 16 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 37 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:41:55.000Z | false | 123 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 76 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 62 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1936 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T22:45:20.000Z | false | 1181 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 64 | 2026-12-04T00:00:00.000Z | false | 105 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 181 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 118 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 68 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 105 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T00:30:00.000Z | true | 148 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T00:30:00.000Z | true | 153 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 118 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 11 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 523 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:50:00.000Z | false | 177 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:50:00.000Z | false | 211 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T02:45:00.000Z | false | 190 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:47:33.000Z | false | 210 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T00:30:00.000Z | false | 1863 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796345400/0/0/0.png | 200 | — | — | — | 189 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:57:54.320Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T00:57:54.320Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T00:57:54.320Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx89ybgw0044ig00mn1djdq7 | 200 | — | 2026-12-04T00:57:54.320Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T00:57:55.585Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx89ycg00003ig7g3wjfwuih/read | 200 | — | 2026-12-04T00:57:55.585Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T00:57:55.585Z | false | 27 | pass | pass · Replay strictly after Last-Event-ID 5605 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 111 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:57:57.341Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx89ydst0047ig00gi3zvgii | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:57:58.546Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T00:58:00.951Z | false | 628 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T00:58:01.015Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d8458c66-864e-462b-b1aa-bc5809efb085 | 200 | 0 | 2026-12-04T00:58:01.006Z | false | 13 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/b8f6b500-625a-4bc2-a9f3-93d8a184f409 | 200 | — | 2026-12-04T00:58:00.951Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d8458c66-864e-462b-b1aa-bc5809efb085/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx89yeqa0048ig00563bq46a/home | 200 | — | 2026-12-04T00:58:01.006Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx89yeqa0048ig00563bq46a/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx89yeqa0048ig00563bq46a/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T00:58:06.441Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx89yeqa0048ig00563bq46a/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx89yeqa0048ig00563bq46a/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d8458c66-864e-462b-b1aa-bc5809efb085 | 204 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T00:58:09.472Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T00:58:09.472Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx89yn5s004lig00dt2nk85d | 200 | 0 | 2026-12-04T00:58:09.472Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx89yn5s004lig00dt2nk85d | 200 | — | 2026-12-04T00:58:09.472Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx89yn5s004lig00dt2nk85d/space | 200 | — | 2026-12-04T00:58:09.472Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx89yn5s004lig00dt2nk85d/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists | 201 | — | 2026-12-04T00:58:13.715Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists/cmx89yqfn004oig00nnvi5hid | 200 | — | 2026-12-04T00:58:13.715Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists/cmx89yqfn004oig00nnvi5hid/items | 201 | — | 2026-12-04T00:58:14.928Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists/cmx89yqfn004oig00nnvi5hid/items/cmx89yrdb004qig00xttzt7lw | 200 | — | 2026-12-04T00:58:14.928Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/notes | 201 | — | 2026-12-04T00:58:16.136Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx89yn5s004lig00dt2nk85d/notes/cmx89ysav004tig0038pr6ru5 | 200 | — | 2026-12-04T00:58:16.136Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/reminders | 201 | — | 2026-12-04T00:58:17.341Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx89yn5s004lig00dt2nk85d/reminders/cmx89yt8c004vig00nmuksiu1 | 200 | — | 2026-12-04T00:58:17.341Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx89yn5s004lig00dt2nk85d/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:58:19.157Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx89yn5s004lig00dt2nk85d/devices/cmx89yumt004wig00ixoksomb | 200 | — | 2026-12-04T00:58:09.472Z | false | 38 | pass | pass |
| GET /api/v1/devices/cmx89yumt004wig00ixoksomb/household | 200 | — | 2026-12-04T00:58:17.341Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx89yumt004wig00ixoksomb/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmx89yumt004wig00ixoksomb/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/devices/cmx89yumt004wig00ixoksomb | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T00:58:22.822Z | false | 41 | pass | pass |
| DELETE /api/v1/me/parcels/3073a63f-3422-4b33-80b4-16708244ce78 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T00:58:24.113Z | false | 376 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 256 | pass | pass |
| PATCH /api/v1/me/calendars/connections/00e75728-5116-4e29-bbe6-2c22c695d7e1 | 200 | — | 2026-12-04T00:58:24.113Z | false | 31 | pass | pass |
| POST /api/v1/me/calendars/connections/00e75728-5116-4e29-bbe6-2c22c695d7e1/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/00e75728-5116-4e29-bbe6-2c22c695d7e1 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists/cmx89yqfn004oig00nnvi5hid/items/cmx89yrdb004qig00xttzt7lw | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/lists/cmx89yqfn004oig00nnvi5hid | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/notes/cmx89ysav004tig0038pr6ru5 | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d/reminders/cmx89yt8c004vig00nmuksiu1 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx89yn5s004lig00dt2nk85d | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 44 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T00:05:01.109Z | false | 1304 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 5 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T00:58:33.606Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T00:58:33.606Z | false | 7 | pass | pass |
| PUT /api/v1/admin/feedback/cmx89z5s50058ig004el8cn5v/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx89xwmi003iig00eu0c7hnt | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-41933e6edcbff3740264 | 200 | 1 | 2026-12-04T00:58:33.008Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx89z5bk0004ig7gjdsxuphw | 200 | — | 2026-12-04T00:58:33.008Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx89z5bk0004ig7gjdsxuphw | 200 | — | 2026-12-04T00:58:33.008Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 89 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T00:57:52.125Z | false | 240 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 7 | 2026-12-04T00:55:32.076Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 31 | 2026-12-04T00:58:35.016Z | false | 24 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T00:58:36.630Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 6 | 2026-12-04T00:58:36.647Z | false | 31 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx89xwmi003iig00eu0c7hnt | 200 | 19 | 2026-12-04T00:58:36.689Z | false | 33 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 27 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:58:37.229Z | — | 25 | pass | pass |
| POST /api/v1/devices/cmx89z8kt0067ig00yeleng3i/feedback | 201 | — | 2026-12-04T00:58:39.045Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx89z8kt0067ig00yeleng3i/feature-flags | 200 | 36 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx89z8kt0067ig00yeleng3i/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx89xwmi003iig00eu0c7hnt&paired=true&online=true | 200 | 1 | 2026-12-04T00:58:39.646Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx89z8kt0067ig00yeleng3i | 200 | — | 2026-12-04T00:58:39.646Z | false | 19 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T00:58:40.254Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx89zawt006iig00jrru835j | 200 | — | 2026-12-04T00:58:40.254Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx89z8kt0067ig00yeleng3i | 200 | 1 | 2026-12-04T00:58:40.254Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx89zawt006iig00jrru835j | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T00:58:42.087Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T00:58:42.087Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx89z8kt0067ig00yeleng3i/broadcasts | 200 | 1 | 2026-12-04T00:58:42.087Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx89zcbq006sig000fgrorvz | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx89z5bq0005ig7gl2mv5224 | 200 | — | 2026-12-04T00:58:43.287Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T00:58:43.287Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx89z5bq0005ig7gl2mv5224 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T00:58:39.045Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx89z5bv0007ig7gvle6vgcn | 200 | — | 2026-12-04T00:58:33.019Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmx89z8kt0067ig00yeleng3i/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx89z8kt0067ig00yeleng3i/log-consents | 201 | — | 2026-12-04T00:58:45.089Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx89z8kt0067ig00yeleng3i/log-requests | 202 | — | 2026-12-04T00:58:45.702Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx89z8kt0067ig00yeleng3i/log-requests | 200 | 1 | 2026-12-04T00:58:45.702Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx89z8kt0067ig00yeleng3i/log-requests | 200 | 1 | 2026-12-04T00:58:45.702Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx89z8kt0067ig00yeleng3i/log-requests/cmx89zf46007dig00i732xdku/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx89z8kt0067ig00yeleng3i/log-requests/cmx89zf46007dig00i732xdku | 200 | 1 | 2026-12-04T00:58:45.702Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx89z8kt0067ig00yeleng3i/log-consents/cmx89zen50079ig00piuspc4w | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 25 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 40 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 70 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 377 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 21 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:58:56.553Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx89znhk007oig001k9soadc/status | 200 | — | 2026-12-04T00:58:56.553Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T00:58:56.553Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx89znhk007oig001k9soadc | 200 | — | 2026-12-04T00:58:56.553Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx89znhk007oig001k9soadc/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx89znhk007oig001k9soadc/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmx89znhk007oig001k9soadc/feed | 200 | 80 | 2026-12-04T00:58:59.013Z | false | 4088 | pass | pass |
| POST /api/v1/devices/cmx89znhk007oig001k9soadc/events | 202 | — | — | — | 55 | pass | pass |
| POST /api/v1/devices/cmx89znhk007oig001k9soadc/heartbeat | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T00:59:03.708Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx89znhk007oig001k9soadc/actions | 201 | — | 2026-12-04T00:59:04.313Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx89znhk007oig001k9soadc/actions | 200 | 1 | 2026-12-04T00:59:04.313Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx89znhk007oig001k9soadc/actions/cmx89zth4008rig006gnwi3uk/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx89znhk007oig001k9soadc/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 14 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/x-5ZAmWfQARz | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:59:06.120Z | false | 42 | pass | pass |
| DELETE /api/v1/me/devices/cmx89znhk007oig001k9soadc | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 285 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 289 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 306 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 124 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 99 | 2026-12-04T00:30:00.000Z | false | 2531 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 92 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 210 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1401 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 425 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 244 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 34 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 56 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 337/337. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
