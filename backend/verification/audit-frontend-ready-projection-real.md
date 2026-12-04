# Real backend endpoint audit (frontend-ready-projection-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 262 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 193 | pass | pass |
| GET /health/ready | 200 | — | — | — | 44 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2529 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T19:39:59.977Z | false | 36 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T19:06:26.000Z | false | 46 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T19:29:18.000Z | false | 48 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 28 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 55 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 43 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 59 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 96 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 48 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 9 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T19:06:26.000Z | false | 102 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 304 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 357 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 151 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 336 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 188 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 16 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 415 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 250 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 202 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 137 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 461 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 36 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T19:29:18.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx9dpm4g005qig38lzv4e96j | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T19:40:25.643Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T19:40:25.643Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T19:40:25.791Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9e1w730001igtskx02nbb5 | 200 | — | 2026-12-04T19:40:25.791Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9e1w2z006eigt88o2sujis | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9e1yf2006gigt84m90c2oy | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9e1yf2006gigt84m90c2oy | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 353 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T19:40:31.697Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T19:27:07.000Z | false | 30 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T19:40:32.903Z | — | 20 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T19:40:32.903Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9e21om006migt8v58banjq | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T19:40:30.043Z | — | 46 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T19:40:30.043Z | false | 34 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 24 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 47 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T19:29:18.000Z | false | 122 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 77 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 57 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1559 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 72 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 116 | 2026-12-04T00:00:00.000Z | false | 91 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 347 | 2026-12-04T18:19:18.000Z | false | 291 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T18:55:00.000Z | false | 113 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T18:45:00.000Z | false | 74 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 193 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T19:30:00.000Z | true | 361 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T19:30:00.000Z | true | 397 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T19:15:00.000Z | false | 137 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 446 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T19:30:00.000Z | false | 165 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:40:00.000Z | false | 201 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T21:30:00.000Z | false | 185 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 231 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T19:30:31.000Z | false | 191 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T18:54:34.447Z | true | 2415 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T19:00:00.000Z | true | 31 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 31 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:54:44.000Z | false | 77 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:40:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796413200/0/0/0.png | 200 | — | — | — | 181 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T19:40:41.567Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T19:40:41.567Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T19:40:41.567Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9e28db006yigt8s461n71d | 200 | — | 2026-12-04T19:40:41.567Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T19:40:42.823Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9e29c70003igts0dluw3es/read | 200 | — | 2026-12-04T19:40:42.823Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T19:40:42.823Z | false | 31 | pass | pass · Replay strictly after Last-Event-ID 8589 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T19:40:44.603Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9e2apm0070igt8ctm5xf3k | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:40:45.808Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T19:40:47.655Z | false | 46 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T19:40:48.252Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/e97fe2be-c59b-4514-b1f9-f13d33d17755 | 200 | 0 | 2026-12-04T19:40:48.243Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/b443667b-4e4f-430e-a0bf-04a743249866 | 200 | — | 2026-12-04T19:40:47.655Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/e97fe2be-c59b-4514-b1f9-f13d33d17755/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9e2bn40072igt8m6lidoim/home | 200 | — | 2026-12-04T19:40:48.243Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9e2bn40072igt8m6lidoim/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9e2bn40072igt8m6lidoim/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T19:40:53.691Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9e2bn40072igt8m6lidoim/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9e2bn40072igt8m6lidoim/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/e97fe2be-c59b-4514-b1f9-f13d33d17755 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T19:40:56.714Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T19:40:56.714Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9e2k220076igt8op8z427i | 200 | 0 | 2026-12-04T19:40:56.714Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmx9e2k220076igt8op8z427i | 200 | — | 2026-12-04T19:40:56.714Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx9e2k220076igt8op8z427i/space | 200 | — | 2026-12-04T19:40:56.714Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9e2k220076igt8op8z427i/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/members/missing | 404 | — | — | — | 329 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/lists | 201 | — | 2026-12-04T19:41:00.962Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9e2k220076igt8op8z427i/lists/cmx9e2nc2007kigt835gd0l0f | 200 | — | 2026-12-04T19:41:00.962Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/lists/cmx9e2nc2007kigt835gd0l0f/items | 201 | — | 2026-12-04T19:41:02.172Z | false | 104 | pass | pass |
| PATCH /api/v1/households/cmx9e2k220076igt8op8z427i/lists/cmx9e2nc2007kigt835gd0l0f/items/cmx9e2o9n007migt8z9unrtuv | 200 | — | 2026-12-04T19:41:02.172Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/notes | 201 | — | 2026-12-04T19:41:03.380Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9e2k220076igt8op8z427i/notes/cmx9e2p77007oigt8yblps426 | 200 | — | 2026-12-04T19:41:03.380Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/reminders | 201 | — | 2026-12-04T19:41:04.595Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9e2k220076igt8op8z427i/reminders/cmx9e2q4z007qigt810i9q2f2 | 200 | — | 2026-12-04T19:41:04.595Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9e2k220076igt8op8z427i/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:41:06.404Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx9e2k220076igt8op8z427i/devices/cmx9e2rj7007sigt8cg52hq91 | 200 | — | 2026-12-04T19:40:56.714Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9e2rj7007sigt8cg52hq91/household | 200 | — | 2026-12-04T19:41:04.595Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9e2rj7007sigt8cg52hq91/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9e2rj7007sigt8cg52hq91/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/devices/cmx9e2rj7007sigt8cg52hq91 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T19:41:10.046Z | false | 32 | pass | pass |
| DELETE /api/v1/me/parcels/44ee0d62-2c8b-4471-9546-5fca7c376858 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T19:41:11.404Z | false | 444 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 269 | pass | pass |
| PATCH /api/v1/me/calendars/connections/e2278cc2-ba7d-46f6-8412-dd728b55b1eb | 200 | — | 2026-12-04T19:41:11.404Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/e2278cc2-ba7d-46f6-8412-dd728b55b1eb/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/e2278cc2-ba7d-46f6-8412-dd728b55b1eb | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/lists/cmx9e2nc2007kigt835gd0l0f/items/cmx9e2o9n007migt8z9unrtuv | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/lists/cmx9e2nc2007kigt835gd0l0f | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/notes/cmx9e2p77007oigt8yblps426 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i/reminders/cmx9e2q4z007qigt810i9q2f2 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9e2k220076igt8op8z427i | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 194 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 93 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 100 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 146 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T19:05:04.412Z | false | 1100 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T19:41:23.429Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/1588a0d7-e5ba-4a91-b752-fea6ae1034cf | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T19:41:25.246Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T19:41:25.246Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9e362m00b0igt8elrpql75/label | 200 | — | — | false | 20 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9e1u25006bigt89c6aeyxh | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-a7de32a7f66fbb24cc86 | 200 | 1 | 2026-12-04T19:41:20.416Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx9e32cg0004igtsd5ibzs12 | 200 | — | 2026-12-04T19:41:20.416Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmx9e32cg0004igtsd5ibzs12 | 200 | — | 2026-12-04T19:41:20.416Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 88 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T19:41:18.718Z | false | 483 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T19:39:00.254Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T19:41:25.010Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T19:41:28.299Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 38 | 2026-12-04T19:41:28.314Z | false | 33 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9e1u25006bigt89c6aeyxh | 200 | 23 | 2026-12-04T19:41:28.356Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:41:28.898Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T19:41:30.724Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9e3aas00c5igt82ruz8mok | 200 | — | 2026-12-04T19:41:30.724Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9e3aas00c5igt82ruz8mok/results | 200 | 0 | 2026-12-04T19:41:30.724Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/me/experiments/cmx9e3aas00c5igt82ruz8mok/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/experiments/cmx9e3aas00c5igt82ruz8mok/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T19:41:32.579Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/releases?version=0.0.0-audit.probe870f8df5664b3a83 | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/releases/cmx9e3c6a00ccigt83m7wnelm/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9dpjto005aig38dvrjhcsl/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/translations | 200 | 1 | — | false | 27 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9dpthe005vig382823j37d/briefing/audio?lang=et | 200 | — | — | false | 94 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 76 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/narration | 200 | — | — | false | 93 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9dpthe005vig382823j37d/coverage | 200 | 2 | 2026-12-04T19:25:00.000Z | false | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/coverage | 200 | 2 | 2026-12-04T19:25:00.000Z | false | 37 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 34 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T19:30:42.505Z | false | 22 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T19:03:27.871Z | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 12 | 2026-12-04T19:03:27.940Z | false | 29 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T19:41:37.392Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/analytics-settings | 200 | — | — | false | 38 | pass | pass |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/feedback | 201 | — | 2026-12-04T19:41:38.598Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9e1u25006bigt89c6aeyxh&paired=true&online=true | 200 | 1 | 2026-12-04T19:41:39.200Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx9e38w100byigt866dvqg6w | 200 | — | 2026-12-04T19:41:39.200Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T19:41:39.811Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9e3hb700d0igt8fl8c2qsr | 200 | — | 2026-12-04T19:41:39.811Z | false | 43 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9e38w100byigt866dvqg6w | 200 | 1 | 2026-12-04T19:41:39.811Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9e3hb700d0igt8fl8c2qsr | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T19:41:41.618Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T19:41:41.618Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/broadcasts | 200 | 1 | 2026-12-04T19:41:41.618Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9e3ipe00dbigt8j3gljcac | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9e32cl0005igtsmrocx0wi | 200 | — | 2026-12-04T19:41:42.832Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T19:41:42.832Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9e32cl0005igtsmrocx0wi | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T19:41:38.598Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9e32cq0007igts8p0bcm84 | 200 | — | 2026-12-04T19:41:20.427Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9e38w100byigt866dvqg6w/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9e38w100byigt866dvqg6w/log-consents | 201 | — | 2026-12-04T19:41:44.628Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx9e38w100byigt866dvqg6w/log-requests | 202 | — | 2026-12-04T19:41:45.239Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9e38w100byigt866dvqg6w/log-requests | 200 | 1 | 2026-12-04T19:41:45.239Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9e38w100byigt866dvqg6w/log-requests | 200 | 1 | 2026-12-04T19:41:45.239Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx9e38w100byigt866dvqg6w/log-requests/cmx9e3lhy00dwigt8tbupaajz/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9e38w100byigt866dvqg6w/log-requests/cmx9e3lhy00dwigt8tbupaajz | 200 | 1 | 2026-12-04T19:41:45.239Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx9e38w100byigt866dvqg6w/log-consents/cmx9e3l0z00drigt8ycv9ni0m | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 36 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 53 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 66 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 382 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:41:56.126Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9e3twd00e7igt8d015firp/status | 200 | — | 2026-12-04T19:41:56.126Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T19:41:56.126Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9e3twd00e7igt8d015firp | 200 | — | 2026-12-04T19:41:56.126Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9e3twd00e7igt8d015firp/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9e3twd00e7igt8d015firp/display-settings | 200 | 11 | — | — | 35 | pass | pass |
| GET /api/v1/devices/cmx9e3twd00e7igt8d015firp/feed | 200 | 80 | 2026-12-04T19:41:58.598Z | true | 3585 | pass | pass |
| POST /api/v1/devices/cmx9e3twd00e7igt8d015firp/events | 202 | — | — | — | 100 | pass | pass |
| POST /api/v1/devices/cmx9e3twd00e7igt8d015firp/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T19:42:02.782Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9e3twd00e7igt8d015firp/actions | 201 | — | 2026-12-04T19:42:03.387Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9e3twd00e7igt8d015firp/actions | 200 | 1 | 2026-12-04T19:42:03.387Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9e3twd00e7igt8d015firp/actions/cmx9e3zi300f5igt8mfp1mad7/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9e3twd00e7igt8d015firp/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 14 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/EAw1XwAfjR4s | 302 | — | — | — | 29 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T19:42:05.204Z | false | 65 | pass | pass |
| DELETE /api/v1/me/devices/cmx9e3twd00e7igt8d015firp | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 317 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 293 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 375 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T19:25:00.000Z | false | 104 | pass | pass |
| GET /api/v1/events/cmx9a45df00gsig18mlwqpc50/briefing?language=et | 200 | 5 | — | false | 30 | pass | pass |
| GET /api/v1/events/cmx9a45df00gsig18mlwqpc50/briefing?language=en | 200 | 5 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 64 | 2026-12-04T19:42:08.000Z | false | 213 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 126 | 2026-12-04T19:42:08.000Z | false | 206 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 188 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 388 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 927 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1433 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1452 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 452 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 2 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 252 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 178 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:42:02.000Z | false | 71 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:42:04.000Z | false | 96 | pass | pass · Replay strictly after Last-Event-ID 4872 |

Passed 383/383. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
