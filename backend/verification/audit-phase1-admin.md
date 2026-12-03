# Real backend endpoint audit (phase1-admin)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 116 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 65 | pass | pass |
| GET /health/ready | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2059 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-03T23:31:49.000Z | true | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-03T23:38:27.000Z | true | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 48 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-03T23:38:27.000Z | false | 823 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 189 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 320 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 369 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 233 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 92 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 113 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 387 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 322 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-03T23:38:27.000Z | — | 10 | pass | pass |
| DELETE /api/v1/me/saved/cmx87e6w30021igxw4e1ail5x | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-03T23:49:12.400Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-03T23:49:12.400Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-03T23:49:12.448Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx87hz0f0001igscdpnrziap | 200 | — | 2026-12-03T23:49:12.448Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx87hyz4002fig00z68xqcml | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmx87i1bn002iig000nm0m5sd | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx87i1bn002iig000nm0m5sd | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1105 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-03T23:49:18.981Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-03T23:08:02.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-03T23:49:20.189Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-03T23:49:20.189Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx87i4zg002nig00wk9uu0ft | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-03T23:49:20.017Z | — | 19 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-03T23:49:20.017Z | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 21 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-03T23:38:27.000Z | false | 79 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 50 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 38 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2501 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T17:37:19.000Z | false | 934 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 57 | 2026-12-03T00:00:00.000Z | false | 55 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 167 | 2026-12-03T19:20:58.000Z | false | 2572 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T22:55:00.000Z | false | 93 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T22:45:00.000Z | false | 64 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 114 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-03T23:45:00.000Z | true | 333 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-03T23:45:00.000Z | true | 557 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-03T22:53:37.000Z | false | 126 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 35 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 516 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-03T23:40:00.000Z | false | 158 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:40:00.000Z | false | 328 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T01:45:00.000Z | false | 197 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-06T00:00:00.000Z | false | 410 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-03T23:39:17.000Z | false | 482 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2319 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-03T23:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-03T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T23:15:00.000Z | false | 1787 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:40:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796341200/0/0/0.png | 200 | — | — | — | 176 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:49:35.001Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-03T23:49:35.001Z | false | 13 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-03T23:49:35.001Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx87igex0030ig00om8j0lbj | 200 | — | 2026-12-03T23:49:35.001Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-03T23:49:36.263Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx87ihdy0003igscoczs7okt/read | 200 | — | 2026-12-03T23:49:36.263Z | — | 25 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T23:49:36.263Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 5402 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:49:38.029Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx87iir00033ig00nprwdgdo | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:49:39.238Z | — | 30 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-03T23:49:41.071Z | false | 38 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-03T23:49:41.672Z | false | 29 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/419c3573-ce00-4a57-98e3-306857111a03 | 200 | 0 | 2026-12-03T23:49:41.664Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/1e7efc8c-c6a5-4087-997a-d042ee3f4712 | 200 | — | 2026-12-03T23:49:41.071Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/419c3573-ce00-4a57-98e3-306857111a03/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx87ijom0034ig004j4xhxof/home | 200 | — | 2026-12-03T23:49:41.664Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx87ijom0034ig004j4xhxof/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx87ijom0034ig004j4xhxof/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-03T23:49:47.104Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx87ijom0034ig004j4xhxof/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx87ijom0034ig004j4xhxof/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/419c3573-ce00-4a57-98e3-306857111a03 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-03T23:49:50.130Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-03T23:49:50.130Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx87is360039ig00ao8eo1kq | 200 | 0 | 2026-12-03T23:49:50.130Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx87is360039ig00ao8eo1kq | 200 | — | 2026-12-03T23:49:50.130Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx87is360039ig00ao8eo1kq/space | 200 | — | 2026-12-03T23:49:50.130Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx87is360039ig00ao8eo1kq/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/members/missing | 404 | — | — | — | 15 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/lists | 201 | — | 2026-12-03T23:49:54.361Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx87is360039ig00ao8eo1kq/lists/cmx87ivco003big00y5ed08u2 | 200 | — | 2026-12-03T23:49:54.361Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/lists/cmx87ivco003big00y5ed08u2/items | 201 | — | 2026-12-03T23:49:55.568Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx87is360039ig00ao8eo1kq/lists/cmx87ivco003big00y5ed08u2/items/cmx87iwa8003eig00yd9ncxp3 | 200 | — | 2026-12-03T23:49:55.568Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/notes | 201 | — | 2026-12-03T23:49:56.776Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx87is360039ig00ao8eo1kq/notes/cmx87ix7s003gig00tagszeim | 200 | — | 2026-12-03T23:49:56.776Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/reminders | 201 | — | 2026-12-03T23:49:57.980Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx87is360039ig00ao8eo1kq/reminders/cmx87iy58003iig002nrs8fi7 | 200 | — | 2026-12-03T23:49:57.980Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx87is360039ig00ao8eo1kq/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:49:59.786Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx87is360039ig00ao8eo1kq/devices/cmx87izjd003jig00stku4366 | 200 | — | 2026-12-03T23:49:50.130Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx87izjd003jig00stku4366/household | 200 | — | 2026-12-03T23:49:57.980Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx87izjd003jig00stku4366/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx87izjd003jig00stku4366/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/devices/cmx87izjd003jig00stku4366 | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-03T23:50:03.427Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/22623f68-2d44-43d7-821a-5e05a6c96636 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-03T23:50:04.655Z | false | 312 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 247 | pass | pass |
| PATCH /api/v1/me/calendars/connections/fecfce5f-9a0b-4b04-8c5f-06bde7b67181 | 200 | — | 2026-12-03T23:50:04.655Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/fecfce5f-9a0b-4b04-8c5f-06bde7b67181/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fecfce5f-9a0b-4b04-8c5f-06bde7b67181 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/lists/cmx87ivco003big00y5ed08u2/items/cmx87iwa8003eig00yd9ncxp3 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/lists/cmx87ivco003big00y5ed08u2 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/notes/cmx87ix7s003gig00tagszeim | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq/reminders/cmx87iy58003iig002nrs8fi7 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx87is360039ig00ao8eo1kq | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 58 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 43 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-03T23:05:01.087Z | false | 1049 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-bbcf9dca6e39dfece20b | 200 | 1 | 2026-12-03T23:50:13.292Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx87j9yk0004igscju6b3st7 | 200 | — | 2026-12-03T23:50:13.292Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx87j9yk0004igscju6b3st7 | 200 | — | 2026-12-03T23:50:13.292Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 78 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 30 | 2026-12-03T23:50:10.013Z | false | 22 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-03T23:50:15.094Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 1 | 2026-12-03T23:50:15.107Z | false | 22 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx87hwwc002cig002dkx9tv6 | 200 | 13 | 2026-12-03T23:50:15.138Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 17 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:50:15.691Z | — | 22 | pass | pass |
| POST /api/v1/devices/cmx87jbt7004vig00mubn744m/heartbeat | 0 | — | — | — | 4 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/devices?ownerId=cmx87hwwc002cig002dkx9tv6&paired=true&online=true | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/devices/cmx87jbt7004vig00mubn744m | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| POST /api/v1/admin/feature-flags | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 224/229. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
