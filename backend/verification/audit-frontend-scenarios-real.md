# Real backend endpoint audit (frontend-scenarios-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 331 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 309 | pass | pass |
| GET /health/ready | 200 | — | — | — | 51 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 691 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T22:41:34.821Z | false | 32 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 12 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T22:35:42.000Z | false | 22 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T22:35:42.000Z | false | 70 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 53 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 21 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T22:35:42.000Z | true | 116 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 354 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 412 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 663 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 511 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 339 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 109 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 235 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 500 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 394 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 38 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T22:35:42.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx9kh4ws007oigfs2drvjnz0 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T22:41:48.203Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T22:41:48.203Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T22:41:48.259Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9kj55v0001igxcl1o4nv7l | 200 | — | 2026-12-04T22:41:48.259Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9kj54a000jigi43fr46pss | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9kj7gn000ligi4lu16zjd2 | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9kj7gn000ligi4lu16zjd2 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 460 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T22:41:54.289Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T22:30:22.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T22:41:55.496Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T22:41:55.496Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9kjaqv000pigi4mbnc9jvc | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T22:41:55.026Z | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T22:41:55.026Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 35 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T22:35:42.000Z | false | 123 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 66 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 51 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1817 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 257 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 121 | 2026-12-04T00:00:00.000Z | false | 127 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 295 | 2026-12-04T19:40:04.000Z | false | 346 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T21:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T21:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 213 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T22:35:42.000Z | true | 1410 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T22:30:00.000Z | true | 611 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T22:35:42.000Z | false | 190 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 11 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 727 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T22:30:00.000Z | false | 192 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T22:40:00.000Z | false | 193 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T00:30:00.000Z | false | 187 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 511 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 215 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T21:58:15.346Z | false | 2227 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T22:00:00.000Z | true | 37 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T20:58:00.000Z | false | 118 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T22:40:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796424000/0/0/0.png | 200 | — | — | — | 187 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T22:42:06.259Z | — | 21 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T22:42:06.259Z | false | 9 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T22:42:06.259Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9kjj1u000zigi4v9z7vnyf | 200 | — | 2026-12-04T22:42:06.259Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T22:42:07.557Z | false | 9 | pass | pass |
| POST /api/v1/me/notifications/cmx9kjk1x0003igxcp7d4fmqg/read | 200 | — | 2026-12-04T22:42:07.557Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T22:42:07.557Z | false | 36 | pass | pass · Replay strictly after Last-Event-ID 9344 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T22:42:09.301Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9kjled0011igi4lzs7ueb4 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T22:42:10.512Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T22:42:12.352Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T22:42:12.952Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/1410c788-171d-48e1-ac99-ae30af02d2ee | 200 | 0 | 2026-12-04T22:42:12.942Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/609a6ce7-5ef6-48eb-ba46-bdc6f4293e08 | 200 | — | 2026-12-04T22:42:12.352Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/1410c788-171d-48e1-ac99-ae30af02d2ee/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9kjmbz0012igi4rmyhwxgq/home | 200 | — | 2026-12-04T22:42:12.942Z | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9kjmbz0012igi4rmyhwxgq/home/actions | 409 | — | — | — | 30 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9kjmbz0012igi4rmyhwxgq/automations/audit-missing/override | 404 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T22:42:18.404Z | false | 18 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9kjmbz0012igi4rmyhwxgq/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9kjmbz0012igi4rmyhwxgq/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/1410c788-171d-48e1-ac99-ae30af02d2ee | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T22:42:21.428Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T22:42:21.428Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9kjur70014igi4bot3a985 | 200 | 0 | 2026-12-04T22:42:21.428Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmx9kjur70014igi4bot3a985 | 200 | — | 2026-12-04T22:42:21.428Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx9kjur70014igi4bot3a985/space | 200 | — | 2026-12-04T22:42:21.428Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9kjur70014igi4bot3a985/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/members/missing | 404 | — | — | — | 84 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/lists | 201 | — | 2026-12-04T22:42:25.675Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9kjur70014igi4bot3a985/lists/cmx9kjy170016igi4n7vncerd | 200 | — | 2026-12-04T22:42:25.675Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/lists/cmx9kjy170016igi4n7vncerd/items | 201 | — | 2026-12-04T22:42:26.888Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9kjur70014igi4bot3a985/lists/cmx9kjy170016igi4n7vncerd/items/cmx9kjyyv0018igi465nw55ws | 200 | — | 2026-12-04T22:42:26.888Z | false | 38 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/notes | 201 | — | 2026-12-04T22:42:28.090Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9kjur70014igi4bot3a985/notes/cmx9kjzwa001aigi4ozehw89c | 200 | — | 2026-12-04T22:42:28.090Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/reminders | 201 | — | 2026-12-04T22:42:29.302Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx9kjur70014igi4bot3a985/reminders/cmx9kk0ty001cigi4er6ckogj | 200 | — | 2026-12-04T22:42:29.302Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9kjur70014igi4bot3a985/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T22:42:31.122Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9kjur70014igi4bot3a985/devices/cmx9kk28h001digi4xtqf2wxl | 200 | — | 2026-12-04T22:42:21.428Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9kk28h001digi4xtqf2wxl/household | 200 | — | 2026-12-04T22:42:29.302Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9kk28h001digi4xtqf2wxl/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9kk28h001digi4xtqf2wxl/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/devices/cmx9kk28h001digi4xtqf2wxl | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T22:42:34.773Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/20170bcb-edfa-4fbd-8a13-2e9cecbaafc2 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T22:42:37.052Z | false | 1265 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 175 | pass | pass |
| PATCH /api/v1/me/calendars/connections/2b346b49-c48a-4f82-a011-d412041694b2 | 200 | — | 2026-12-04T22:42:37.052Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/2b346b49-c48a-4f82-a011-d412041694b2/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2b346b49-c48a-4f82-a011-d412041694b2 | 204 | — | — | — | 91 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/lists/cmx9kjy170016igi4n7vncerd/items/cmx9kjyyv0018igi465nw55ws | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/lists/cmx9kjy170016igi4n7vncerd | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/notes/cmx9kjzwa001aigi4ozehw89c | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985/reminders/cmx9kk0ty001cigi4er6ckogj | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9kjur70014igi4bot3a985 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 59 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 49 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 99 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T22:05:03.300Z | false | 1253 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 126 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 20 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 42 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T22:42:48.876Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/9b77767a-a874-4e31-a439-a4eecd15c338 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T22:42:50.687Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T22:42:50.687Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9kkhbz001tigi4l37ymlyx/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9kj33d000higi4wjvla60b | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-043488d2e95b69738479 | 200 | 1 | 2026-12-04T22:42:45.855Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx9kkdlq0004igxcoeowpusq | 200 | — | 2026-12-04T22:42:45.855Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9kkdlq0004igxcoeowpusq | 200 | — | 2026-12-04T22:42:45.855Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 100 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T22:42:05.791Z | false | 861 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 7 | 2026-12-04T22:41:21.398Z | false | 23 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 23 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T22:42:50.038Z | false | 53 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T22:42:54.120Z | false | 29 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-04T22:42:54.136Z | false | 38 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9kj33d000higi4wjvla60b | 200 | 23 | 2026-12-04T22:42:54.182Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 29 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T22:42:54.715Z | — | 23 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T22:42:56.542Z | false | 30 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9kklum002wigi42aspy5rs | 200 | — | 2026-12-04T22:42:56.542Z | false | 33 | pass | pass |
| GET /api/v1/admin/experiments/cmx9kklum002wigi42aspy5rs/results | 200 | 0 | 2026-12-04T22:42:56.542Z | false | 30 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/experiments/cmx9kklum002wigi42aspy5rs/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/experiments/cmx9kklum002wigi42aspy5rs/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T22:42:58.380Z | false | 21 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/releases?version=0.0.0-audit.probe743c6d0b5bdedf8e | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/releases/cmx9kknps0033igi494w5bc7t/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9kh4ws007oigfs2drvjnz0/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/translations | 200 | 1 | — | false | 115 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx99rfaw003xig188c4il2qs/briefing/audio?lang=et | 200 | — | — | false | 134 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 111 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/narration | 200 | — | — | false | 119 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9jeh8x00a4iggs0cc4icfs/coverage | 200 | 2 | 2026-12-04T21:33:05.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/coverage | 200 | 2 | 2026-12-04T21:33:05.000Z | false | 35 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 37 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 39 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T22:41:23.152Z | false | 50 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T21:47:04.173Z | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T21:47:04.214Z | false | 31 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T22:43:03.205Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/analytics-settings | 200 | — | — | false | 28 | pass | pass |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/feedback | 201 | — | 2026-12-04T22:43:04.416Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/heartbeat | 200 | 0 | — | — | 58 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9kj33d000higi4wjvla60b&paired=true&online=true | 200 | 1 | 2026-12-04T22:43:05.069Z | false | 32 | pass | pass |
| GET /api/v1/admin/devices/cmx9kkkfu002rigi42ix81jkj | 200 | — | 2026-12-04T22:43:05.069Z | false | 21 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T22:43:05.648Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9kksvk003qigi4cwclr0pk | 200 | — | 2026-12-04T22:43:05.648Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9kkkfu002rigi42ix81jkj | 200 | 1 | 2026-12-04T22:43:05.648Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9kksvk003qigi4cwclr0pk | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T22:43:07.457Z | false | 28 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T22:43:07.457Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/broadcasts | 200 | 1 | 2026-12-04T22:43:07.457Z | false | 27 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9kku9t0040igi4aw3k5391 | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9kkdlw0005igxcfgmq8edd | 200 | — | 2026-12-04T22:43:08.676Z | false | 33 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T22:43:08.676Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9kkdlw0005igxcfgmq8edd | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T22:43:04.416Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9kkdm10007igxct6ynmzak | 200 | — | 2026-12-04T22:42:45.865Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9kkkfu002rigi42ix81jkj/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx9kkkfu002rigi42ix81jkj/log-consents | 201 | — | 2026-12-04T22:43:10.482Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9kkkfu002rigi42ix81jkj/log-requests | 202 | — | 2026-12-04T22:43:11.111Z | false | 35 | pass | pass |
| GET /api/v1/admin/devices/cmx9kkkfu002rigi42ix81jkj/log-requests | 200 | 1 | 2026-12-04T22:43:11.111Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/log-requests | 200 | 1 | 2026-12-04T22:43:11.111Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9kkkfu002rigi42ix81jkj/log-requests/cmx9kkx3a004kigi4xt5uucyn/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9kkkfu002rigi42ix81jkj/log-requests/cmx9kkx3a004kigi4xt5uucyn | 200 | 1 | 2026-12-04T22:43:11.111Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9kkkfu002rigi42ix81jkj/log-consents/cmx9kkwlu004gigi4qgg7ffqf | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 57 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 78 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 14 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 15 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 16 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 69 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 60 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 107 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 449 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T22:43:21.993Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/status | 200 | — | 2026-12-04T22:43:21.993Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T22:43:21.993Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9kl5hl004tigi48gqe6ic9 | 200 | — | 2026-12-04T22:43:21.993Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/feed | 200 | 80 | 2026-12-04T22:43:24.459Z | false | 1091 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T22:43:26.160Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/actions | 201 | — | 2026-12-04T22:43:26.769Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/actions | 200 | 1 | 2026-12-04T22:43:26.769Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/actions/cmx9kl968005higi4q8zs8778/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9kl5hl004tigi48gqe6ic9/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 17 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/7RjvAaeVTeh3 | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 49 | pass | pass |
| DELETE /api/v1/me/devices/cmx9kl5hl004tigi48gqe6ic9 | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 305 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 311 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 426 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T22:35:42.000Z | false | 105 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=et | 200 | 5 | — | false | 99 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=en | 200 | 5 | — | false | 86 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 202 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1466 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 870 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 404 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 239 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 450 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T23:05:55.886450+00:00 | false | 69 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T23:10:27.495Z | false | 91 | pass | pass · Replay strictly after Last-Event-ID 5399 |

Passed 389/389. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
