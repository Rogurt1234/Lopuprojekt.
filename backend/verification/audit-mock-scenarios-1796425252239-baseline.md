# Isolated mock backend endpoint audit (mock-scenarios-1796425252239-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 63 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 15 | pass | pass |
| GET /health/ready | 200 | — | — | — | 49 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 581 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 6 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| POST /api/v1/auth/login | 200 | — | — | — | 334 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:01:13.681Z | false | 16 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:01:08.936Z | false | 27 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:00:58.694Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:00:58.694Z | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 33 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:00:55.207Z | false | 28 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:00:58.694Z | false | 24 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:00:55.207Z | false | 37 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 107 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 342 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 289 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 35 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:00:58.694Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:01:25.450Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:01:25.450Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:01:25.657Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9l8dnd0001ign073q49nao | 200 | — | 2026-12-04T23:01:25.657Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9l8dhm02frigf43wg2yldl | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9l8fts02ftigf4nd4gh8ka | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9l8fts02ftigf4nd4gh8ka | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 230 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:01:31.542Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:00:55.207Z | false | 17 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:01:32.756Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:01:32.756Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9l8j4k02fxigf4m9pisolv | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:01:11.483Z | true | 60 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 15 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:01:09.915Z | false | 6 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:01:09.223Z | false | 6 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:01:09.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:01:09.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:01:09.223Z | false | 44 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:01:11.483Z | false | 50 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:00:58.694Z | false | 16 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:01:10.148Z | false | 11 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:01:10.148Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:01:09.223Z | false | 8 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:01:09.223Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:00:58.694Z | false | 15 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796425200/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:01:33.961Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:01:33.961Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:01:33.961Z | — | 17 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9l8k2002g7igf4di7ksbc6 | 200 | — | 2026-12-04T23:01:33.961Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:01:35.227Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9l8l170003ign0wtbauoeg/read | 200 | — | 2026-12-04T23:01:35.227Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:01:35.227Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:01:37.001Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9l8meg02g9igf4g1ybdj7n | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:01:38.217Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:01:40.060Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:01:40.672Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/1fd68049-41f3-4a41-817d-50f1ecff217c | 200 | 0 | 2026-12-04T23:01:40.665Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/187b700c-7713-4804-8a5e-caf878317d99 | 200 | — | 2026-12-04T23:01:40.060Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/1fd68049-41f3-4a41-817d-50f1ecff217c/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9l8nc902gaigf4dh1l8m13/home | 200 | — | 2026-12-04T23:01:40.665Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9l8nc902gaigf4dh1l8m13/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9l8nc902gaigf4dh1l8m13/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:01:46.099Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9l8nc902gaigf4dh1l8m13/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9l8nc902gaigf4dh1l8m13/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/1fd68049-41f3-4a41-817d-50f1ecff217c | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:01:49.130Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:01:49.130Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p | 200 | 0 | 2026-12-04T23:01:49.130Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p | 200 | — | 2026-12-04T23:01:49.130Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/space | 200 | — | 2026-12-04T23:01:49.130Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/invites | 202 | — | 2026-12-04T23:01:50.341Z | false | 21 | FAIL | FAIL · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/invites/missing | 204 | — | — | — | 17 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists | 201 | — | 2026-12-04T23:01:53.366Z | false | 45 | pass | pass |
| PATCH /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists/cmx9l8z1202geigf4t3hold27 | 200 | — | 2026-12-04T23:01:53.366Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists/cmx9l8z1202geigf4t3hold27/items | 201 | — | 2026-12-04T23:01:54.578Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists/cmx9l8z1202geigf4t3hold27/items/cmx9l8zyp02ggigf4bf654vsk | 200 | — | 2026-12-04T23:01:54.578Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/notes | 201 | — | 2026-12-04T23:01:55.800Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/notes/cmx9l90wn02giigf4q3nahe8m | 200 | — | 2026-12-04T23:01:55.800Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/reminders | 201 | — | 2026-12-04T23:01:57.025Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/reminders/cmx9l91uo02gkigf4ttwrraon | 200 | — | 2026-12-04T23:01:57.025Z | false | 36 | pass | pass |
| POST /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:01:58.832Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/devices/cmx9l938w02gligf43bod21w3 | 200 | — | 2026-12-04T23:01:49.130Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9l938w02gligf43bod21w3/household | 200 | — | 2026-12-04T23:01:57.025Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9l938w02gligf43bod21w3/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9l938w02gligf43bod21w3/household/actions | 200 | — | — | false | 43 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/devices/cmx9l938w02gligf43bod21w3 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:02:02.463Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/de930074-357f-4bda-b5a5-88c895e2777f | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:02:03.675Z | false | 58 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| PATCH /api/v1/me/calendars/connections/3360ed0d-92bb-4fc6-b2b8-346e214d441c | 200 | — | 2026-12-04T23:02:03.675Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/3360ed0d-92bb-4fc6-b2b8-346e214d441c/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/3360ed0d-92bb-4fc6-b2b8-346e214d441c | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists/cmx9l8z1202geigf4t3hold27/items/cmx9l8zyp02ggigf4bf654vsk | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/lists/cmx9l8z1202geigf4t3hold27 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/notes/cmx9l90wn02giigf4q3nahe8m | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p/reminders/cmx9l91uo02gkigf4ttwrraon | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9l8vrd02gcigf4a8k24l7p | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 97 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 128 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 18 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 26 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:02:14.614Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/6fb95455-4ffd-41c6-b450-ce1f836aead1 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:02:16.436Z | false | 25 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:02:16.436Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9l9gtv02h1igf46rh50v9e/label | 200 | — | — | false | 26 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:01:11.399Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9l8bdg02fpigf45vcyvsuk | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-fa1288faa28b8a454b2c | 200 | 1 | 2026-12-04T23:02:11.590Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx9l9d390004ign0w2cfzatw | 200 | — | 2026-12-04T23:02:11.590Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx9l9d390004ign0w2cfzatw | 200 | — | 2026-12-04T23:02:11.590Z | false | 24 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 21 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:01:10.506Z | false | 43 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:01:10.502Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 21 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:02:19.454Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-04T23:02:19.467Z | false | 22 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9l8bdg02fpigf45vcyvsuk | 200 | 23 | 2026-12-04T23:02:19.499Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:02:20.058Z | — | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:01:11.438Z | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:02:21.883Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9l9l1602i4igf4fq5ychlb | 200 | — | 2026-12-04T23:02:21.883Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9l9l1602i4igf4fq5ychlb/results | 200 | 0 | 2026-12-04T23:02:21.883Z | false | 21 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx9l9l1602i4igf4fq5ychlb/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/experiments/cmx9l9l1602i4igf4fq5ychlb/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:02:23.723Z | false | 28 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/releases?version=0.0.0-audit.probe0840a83ae6583e08 | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/releases/cmx9l9mww02ibigf4k477ch43/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/translations | 200 | 0 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/audit-missing-narration-event/briefing/audio?lang=et | 404 | — | — | — | 6 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | FAIL · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. Unexpected server error: NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 14 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/story-summary | 404 | — | — | — | 23 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 21 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:02:28.552Z | false | 23 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/feedback | 201 | — | 2026-12-04T23:02:29.760Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9l8bdg02fpigf45vcyvsuk&paired=true&online=true | 200 | 1 | 2026-12-04T23:02:30.354Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9l9jmi02hzigf4f0bjyk7u | 200 | — | 2026-12-04T23:02:30.354Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:02:30.968Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9l9s1k02iyigf4wr56olka | 200 | — | 2026-12-04T23:02:30.968Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9l9jmi02hzigf4f0bjyk7u | 200 | 1 | 2026-12-04T23:02:30.968Z | false | 11 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9l9s1k02iyigf4wr56olka | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:02:32.778Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:02:32.778Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/broadcasts | 200 | 1 | 2026-12-04T23:02:32.778Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9l9tft02j8igf4idvt7578 | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9l9d3f0005ign0bgl2yixt | 200 | — | 2026-12-04T23:02:34.003Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:02:34.003Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9l9d3f0005ign0bgl2yixt | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:02:29.760Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9l9d3k0007ign05egenkgr | 200 | — | 2026-12-04T23:02:11.600Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-consents | 201 | — | 2026-12-04T23:02:35.810Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-requests | 202 | — | 2026-12-04T23:02:36.425Z | false | 29 | pass | pass |
| GET /api/v1/admin/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-requests | 200 | 1 | 2026-12-04T23:02:36.425Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-requests | 200 | 1 | 2026-12-04T23:02:36.425Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-requests/cmx9l9w9502jsigf41ra27idh/result | 200 | — | — | false | 24 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-requests/cmx9l9w9502jsigf41ra27idh | 200 | 1 | 2026-12-04T23:02:36.425Z | false | 17 | pass | pass |
| DELETE /api/v1/me/devices/cmx9l9jmi02hzigf4f0bjyk7u/log-consents/cmx9l9vs102joigf4krrmctyb | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 40 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 24 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 12 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 16 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 60 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 34 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 382 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:02:47.299Z | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9la4n602k1igf40v21u2at/status | 200 | — | 2026-12-04T23:02:47.299Z | — | 10 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:02:47.299Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9la4n602k1igf40v21u2at | 200 | — | 2026-12-04T23:02:47.299Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9la4n602k1igf40v21u2at/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9la4n602k1igf40v21u2at/display-settings | 200 | 11 | — | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9la4n602k1igf40v21u2at/feed | 200 | 87 | 2026-12-04T23:02:49.761Z | false | 585 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9la4n602k1igf40v21u2at/events | 202 | — | — | — | 54 | pass | pass |
| POST /api/v1/devices/cmx9la4n602k1igf40v21u2at/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:02:50.952Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9la4n602k1igf40v21u2at/actions | 201 | — | 2026-12-04T23:02:51.559Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9la4n602k1igf40v21u2at/actions | 200 | 1 | 2026-12-04T23:02:51.559Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9la4n602k1igf40v21u2at/actions/cmx9la7xj02k5igf4uxasmtic/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9la4n602k1igf40v21u2at/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:01:09.906Z | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:01:09.906Z | — | 12 | pass | pass · Unchanged active state. |
| GET /api/v1/s/Yo98pFYCq2Oa | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass |
| DELETE /api/v1/me/devices/cmx9la4n602k1igf40v21u2at | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 322 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 331 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 438 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:01:11.483Z | false | 24 | pass | pass |
| GET /api/v1/events/cmx9l80q6005uigf44ctnxp5n/briefing?language=et | 200 | 4 | — | false | 28 | pass | pass |
| GET /api/v1/events/cmx9l80q6005uigf44ctnxp5n/briefing?language=en | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 67 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:40:58.694Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 74 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:01:09.106Z | false | 13 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:01:09.110Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 385/387. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
