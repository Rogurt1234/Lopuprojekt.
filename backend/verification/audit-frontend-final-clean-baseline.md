# Isolated mock backend endpoint audit (mock-scenarios-1796441831556-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 59 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 11 | pass | pass |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 545 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| POST /api/v1/auth/login | 200 | — | — | — | 333 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:37:33.013Z | false | 16 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:37:28.473Z | false | 25 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:37:40.850Z | false | 119 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:37:41.013Z | false | 86 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:37:18.513Z | false | 13 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:37:18.513Z | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 14 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 37 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:37:14.763Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:37:18.513Z | false | 22 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:37:41.275Z | false | 84 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 104 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 338 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 297 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:37:42.771Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:37:42.788Z | false | 15 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:37:42.804Z | false | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 31 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:37:18.513Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:37:45.181Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:37:45.181Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:37:45.334Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9v3qlx0001igccyetumfio | 200 | — | 2026-12-05T03:37:45.334Z | — | 24 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9v3qho02fviggk98rdouj6 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9v3su502fxiggku8drh36h | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9v3su502fxiggku8drh36h | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 259 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:37:51.267Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:37:14.763Z | false | 22 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:37:52.481Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:37:52.481Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9v3w4h02g1iggkmu90bc6i | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 36 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:37:30.935Z | true | 73 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 16 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 11 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 12 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 12 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 16 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:37:29.421Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:37:28.731Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:37:28.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:37:28.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 16 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:37:28.731Z | false | 44 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:37:30.935Z | false | 77 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:37:18.513Z | false | 18 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:37:29.632Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:37:29.632Z | false | 21 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:37:28.731Z | false | 31 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:37:28.731Z | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796441400/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:37:53.800Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:37:53.800Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:37:53.800Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9v3x5402gbiggk2t67lb08 | 200 | — | 2026-12-05T03:37:53.800Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:37:55.064Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9v3y480003igcc9vgimz0p/read | 200 | — | 2026-12-05T03:37:55.064Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:37:55.064Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:37:56.826Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9v3zh602gdiggkukxwo1zr | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:37:58.050Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:37:59.894Z | false | 41 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:38:00.496Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/1025c53b-494f-4d5d-9d96-2f37d6cdbb20 | 200 | 0 | 2026-12-05T03:38:00.487Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/aab26dc6-f63a-4ed1-b87c-a684fb24128e | 200 | — | 2026-12-05T03:37:59.894Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/1025c53b-494f-4d5d-9d96-2f37d6cdbb20/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9v40f502geiggkrkvleqqa/home | 200 | — | 2026-12-05T03:38:00.487Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9v40f502geiggkrkvleqqa/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9v40f502geiggkrkvleqqa/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:38:05.934Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9v40f502geiggkrkvleqqa/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9v40f502geiggkrkvleqqa/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/1025c53b-494f-4d5d-9d96-2f37d6cdbb20 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:38:08.967Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:38:08.967Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9v48ue02ggiggk2rtomtzl | 200 | 0 | 2026-12-05T03:38:08.967Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9v48ue02ggiggk2rtomtzl | 200 | — | 2026-12-05T03:38:08.967Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/space | 200 | — | 2026-12-05T03:38:08.967Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/invites | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/invites | 202 | — | 2026-12-05T03:38:10.183Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists | 201 | — | 2026-12-05T03:38:13.217Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists/cmx9v4c4h02giiggkgtgcr6t4 | 200 | — | 2026-12-05T03:38:13.217Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists/cmx9v4c4h02giiggkgtgcr6t4/items | 201 | — | 2026-12-05T03:38:14.423Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists/cmx9v4c4h02giiggkgtgcr6t4/items/cmx9v4d1z02gkiggk09irplge | 200 | — | 2026-12-05T03:38:14.423Z | false | 38 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/notes | 201 | — | 2026-12-05T03:38:15.624Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/notes/cmx9v4dzb02gmiggktn7625am | 200 | — | 2026-12-05T03:38:15.624Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/reminders | 201 | — | 2026-12-05T03:38:16.826Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/reminders/cmx9v4ewq02goiggkscsj4zjy | 200 | — | 2026-12-05T03:38:16.826Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:38:18.635Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/devices/cmx9v4gay02gpiggk84352xt9 | 200 | — | 2026-12-05T03:38:08.967Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx9v4gay02gpiggk84352xt9/household | 200 | — | 2026-12-05T03:38:16.826Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9v4gay02gpiggk84352xt9/agenda | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/devices/cmx9v4gay02gpiggk84352xt9/household/actions | 200 | — | — | false | 43 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/devices/cmx9v4gay02gpiggk84352xt9 | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:38:22.261Z | false | 45 | pass | pass |
| DELETE /api/v1/me/parcels/6ae94683-2ba9-4b4e-9eda-ea737837dcf2 | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:38:23.477Z | false | 62 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 35 | pass | pass |
| PATCH /api/v1/me/calendars/connections/706345cd-64c0-44e7-8a50-4cde7bfe3cc1 | 200 | — | 2026-12-05T03:38:23.477Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/706345cd-64c0-44e7-8a50-4cde7bfe3cc1/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/706345cd-64c0-44e7-8a50-4cde7bfe3cc1 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists/cmx9v4c4h02giiggkgtgcr6t4/items/cmx9v4d1z02gkiggk09irplge | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/lists/cmx9v4c4h02giiggkgtgcr6t4 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/notes/cmx9v4dzb02gmiggktn7625am | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl/reminders/cmx9v4ewq02goiggkscsj4zjy | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9v48ue02ggiggk2rtomtzl | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 122 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 110 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 142 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 121 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 204 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 19 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 30 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 39 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:38:34.555Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/55e1bfd5-a0b8-45b6-8503-36dbb864dab9 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:38:36.382Z | false | 24 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:38:36.382Z | false | 7 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9v4tzy02h5iggkhetnixmj/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:37:30.858Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9v3nwx02fpiggk3bdkum74 | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-746bba393494d11e516e | 200 | 1 | 2026-12-05T03:38:31.526Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx9v4q920004igcc76s1i2lo | 200 | — | 2026-12-05T03:38:31.526Z | false | 27 | pass | pass |
| PATCH /api/v1/admin/users/cmx9v4q920004igcc76s1i2lo | 200 | — | 2026-12-05T03:38:31.526Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 32 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:37:29.998Z | false | 56 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:37:29.993Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 16 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:38:39.393Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T03:38:39.410Z | false | 34 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9v3nwx02fpiggk3bdkum74 | 200 | 24 | 2026-12-05T03:38:39.456Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 26 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:38:39.987Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T03:37:30.893Z | false | 16 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:38:41.830Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9v4y7902i8iggkxjuttnnh | 200 | — | 2026-12-05T03:38:41.830Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmx9v4y7902i8iggkxjuttnnh/results | 200 | 0 | 2026-12-05T03:38:41.830Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx9v4y7902i8iggkxjuttnnh/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/experiments/cmx9v4y7902i8iggkxjuttnnh/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 16 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:38:43.673Z | false | 83 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/releases?version=0.0.0-audit.probec0f2cead901e003a | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/releases/cmx9v504602ifiggkeizb7o2v/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/translations | 200 | 0 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 18 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/narration | 200 | — | — | false | 108 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 9 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 12 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/coverage | 404 | — | — | — | 47 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/story-summary | 404 | — | — | — | 23 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 31 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 31 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:38:48.535Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/analytics-settings | 200 | — | — | false | 28 | pass | pass |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/feedback | 201 | — | 2026-12-05T03:38:49.741Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/feature-flags | 200 | 49 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9v3nwx02fpiggk3bdkum74&paired=true&online=true | 200 | 1 | 2026-12-05T03:38:50.337Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9v4ws202i3iggkaslscorl | 200 | — | 2026-12-05T03:38:50.337Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:38:50.956Z | false | 21 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9v558r02j2iggk4j3y2oat | 200 | — | 2026-12-05T03:38:50.956Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9v4ws202i3iggkaslscorl | 200 | 1 | 2026-12-05T03:38:50.956Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9v558r02j2iggk4j3y2oat | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:38:52.766Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:38:52.766Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/broadcasts | 200 | 1 | 2026-12-05T03:38:52.766Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9v56n102jciggkg9zqx0n1 | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9v4q970005igccaf2ud76a | 200 | — | 2026-12-05T03:38:53.972Z | false | 24 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:38:53.972Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9v4q970005igccaf2ud76a | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:38:49.741Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9v4q9d0007igccbb65ngxy | 200 | — | 2026-12-05T03:38:31.537Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9v4ws202i3iggkaslscorl/log-consents | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/devices/cmx9v4ws202i3iggkaslscorl/log-consents | 201 | — | 2026-12-05T03:38:55.779Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9v4ws202i3iggkaslscorl/log-requests | 202 | — | 2026-12-05T03:38:56.393Z | false | 29 | pass | pass |
| GET /api/v1/admin/devices/cmx9v4ws202i3iggkaslscorl/log-requests | 200 | 1 | 2026-12-05T03:38:56.393Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9v4ws202i3iggkaslscorl/log-requests | 200 | 1 | 2026-12-05T03:38:56.393Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9v4ws202i3iggkaslscorl/log-requests/cmx9v59ft02jwiggkmrl45t4z/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9v4ws202i3iggkaslscorl/log-requests/cmx9v59ft02jwiggkmrl45t4z | 200 | 1 | 2026-12-05T03:38:56.393Z | false | 18 | pass | pass |
| DELETE /api/v1/me/devices/cmx9v4ws202i3iggkaslscorl/log-consents/cmx9v58yr02jsiggkqa7h8hp7 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 46 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 24 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 27 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 12 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 60 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 83 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 42 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 54 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 459 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 13 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 11 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:39:07.296Z | — | 17 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:39:09.140Z | false | 44 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:39:09.153Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/9f94fc00-e916-44e9-98c2-fe802b37446c | 200 | — | 2026-12-05T03:39:09.721Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/9f94fc00-e916-44e9-98c2-fe802b37446c/url | 200 | — | 2026-12-05T03:39:09.721Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=9f94fc00-e916-44e9-98c2-fe802b37446c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=9f94fc00-e916-44e9-98c2-fe802b37446c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:39:09.721Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/9f94fc00-e916-44e9-98c2-fe802b37446c/url | 200 | — | 2026-12-05T03:39:09.721Z | false | 55 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=9f94fc00-e916-44e9-98c2-fe802b37446c&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/images | 200 | 1 | 2026-12-05T03:39:11.004Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9v5hun02k5iggkws56koo9/images/9f94fc00-e916-44e9-98c2-fe802b37446c/url | 200 | — | 2026-12-05T03:39:09.721Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/9f94fc00-e916-44e9-98c2-fe802b37446c | 204 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:39:12.760Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/status | 200 | — | 2026-12-05T03:39:07.296Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:39:07.296Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9v5hun02k5iggkws56koo9 | 200 | — | 2026-12-05T03:39:07.296Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9v5hun02k5iggkws56koo9/display-settings | 200 | 11 | — | — | 35 | pass | pass |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/feed | 200 | 87 | 2026-12-05T03:39:14.021Z | false | 673 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9v5hun02k5iggkws56koo9/events | 202 | — | — | — | 63 | pass | pass |
| POST /api/v1/devices/cmx9v5hun02k5iggkws56koo9/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:39:15.278Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9v5hun02k5iggkws56koo9/actions | 201 | — | 2026-12-05T03:39:15.881Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/actions | 200 | 1 | 2026-12-05T03:39:15.881Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9v5hun02k5iggkws56koo9/actions/cmx9v5oh502kbiggks2vkbim0/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9v5hun02k5iggkws56koo9/update?version=7.0.0&channel=stable | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:37:29.412Z | false | 15 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:37:29.412Z | — | 11 | pass | pass · Unchanged active state. |
| GET /api/v1/s/iDrMtaTUSpos | 302 | — | — | — | 20 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass |
| DELETE /api/v1/me/devices/cmx9v5hun02k5iggkws56koo9 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 294 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 298 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 328 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 487 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:37:30.935Z | false | 22 | pass | pass |
| GET /api/v1/events/cmx9v3dkx005uiggk3qx6h8s2/briefing?language=et | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/events/cmx9v3dkx005uiggk3qx6h8s2/briefing?language=en | 200 | 4 | — | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:37:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:37:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 79 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 31 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:17:18.513Z | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 72 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:37:28.623Z | false | 18 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:37:28.627Z | false | 12 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 404/404. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
