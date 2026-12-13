# Isolated mock backend endpoint audit (mock-scenarios-1796451642689-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 69 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 11 | pass | pass |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 386 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 697 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 13 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 21 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 8 | pass | FAIL · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. Unexpected server error: NOT_FOUND. |
| POST /api/v1/auth/login | 200 | — | — | — | 304 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T06:21:04.732Z | false | 14 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 304 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T06:20:59.895Z | false | 27 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T06:21:14.633Z | false | 129 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T06:21:14.742Z | false | 32 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 8 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T06:20:49.774Z | false | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T06:20:49.774Z | false | 16 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 42 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T06:20:45.988Z | false | 18 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T06:20:49.774Z | false | 32 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 11 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T06:21:15.060Z | false | 69 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:21:15.383Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T06:21:15.399Z | false | 16 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T06:21:15.418Z | false | 18 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T06:20:49.774Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T06:21:17.807Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T06:21:17.807Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T06:21:17.991Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa0y23r0001ighgeqlj9gu0 | 200 | — | 2026-12-05T06:21:17.991Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa0y1ym02fsigh42ugm98mt | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 16 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa0y4av02fuigh4ngtc8z2e | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa0y4av02fuigh4ngtc8z2e | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 9 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 288 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T06:21:23.864Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T06:20:45.988Z | false | 16 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T06:21:25.070Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T06:21:25.070Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa0y7ke02fyigh4yj9ld5cc | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T06:21:02.509Z | true | 73 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 18 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 11 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 15 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 10 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T06:21:00.870Z | false | 7 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T05:21:00.178Z | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T06:21:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T06:21:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T06:21:00.178Z | false | 45 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T06:21:02.509Z | false | 42 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T06:20:49.774Z | false | 17 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T06:21:01.062Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:20:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T08:15:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T08:21:01.062Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T06:21:00.178Z | false | 10 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T06:21:00.178Z | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T06:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:20:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796451600/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:21:26.322Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T06:21:26.322Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T06:21:26.322Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa0y8j502g8igh47ifa2lqi | 200 | — | 2026-12-05T06:21:26.322Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T06:21:27.601Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmxa0y9ip0003ighg1xpmi589/read | 200 | — | 2026-12-05T06:21:27.601Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:21:27.601Z | false | 41 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:21:29.367Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa0yavr02gaigh40tarfeg1 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:21:30.580Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T06:21:32.431Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T06:21:33.028Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/225eab7c-b665-4ccd-b252-cb95495fab31 | 200 | 0 | 2026-12-05T06:21:33.019Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ee77cb12-7a37-4347-bb80-af98f7aa2a43 | 200 | — | 2026-12-05T06:21:32.431Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/225eab7c-b665-4ccd-b252-cb95495fab31/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa0ybtg02gbigh4zjzjpyak/home | 200 | — | 2026-12-05T06:21:33.019Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmxa0ybtg02gbigh4zjzjpyak/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa0ybtg02gbigh4zjzjpyak/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T06:21:38.458Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa0ybtg02gbigh4zjzjpyak/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa0ybtg02gbigh4zjzjpyak/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/225eab7c-b665-4ccd-b252-cb95495fab31 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T06:21:41.481Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T06:21:41.481Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa0yk8902gdigh4a981zlre | 200 | 0 | 2026-12-05T06:21:41.481Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmxa0yk8902gdigh4a981zlre | 200 | — | 2026-12-05T06:21:41.481Z | false | 25 | pass | pass |
| GET /api/v1/households/cmxa0yk8902gdigh4a981zlre/space | 200 | — | 2026-12-05T06:21:41.481Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxa0yk8902gdigh4a981zlre/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/invites | 202 | — | 2026-12-05T06:21:42.702Z | false | 20 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists | 201 | — | 2026-12-05T06:21:45.757Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists/cmxa0ynj102gfigh4edwaxpcf | 200 | — | 2026-12-05T06:21:45.757Z | false | 28 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists/cmxa0ynj102gfigh4edwaxpcf/items | 201 | — | 2026-12-05T06:21:46.962Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists/cmxa0ynj102gfigh4edwaxpcf/items/cmxa0yogh02ghigh4751vh4vt | 200 | — | 2026-12-05T06:21:46.962Z | false | 28 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/notes | 201 | — | 2026-12-05T06:21:48.178Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmxa0yk8902gdigh4a981zlre/notes/cmxa0ypea02gjigh4ct44vgrx | 200 | — | 2026-12-05T06:21:48.178Z | false | 28 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/reminders | 201 | — | 2026-12-05T06:21:49.382Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmxa0yk8902gdigh4a981zlre/reminders/cmxa0yqbq02gligh4wyrlnspz | 200 | — | 2026-12-05T06:21:49.382Z | false | 36 | pass | pass |
| POST /api/v1/households/cmxa0yk8902gdigh4a981zlre/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:21:51.192Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmxa0yk8902gdigh4a981zlre/devices/cmxa0yrpz02gmigh4gabcf506 | 200 | — | 2026-12-05T06:21:41.481Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmxa0yrpz02gmigh4gabcf506/household | 200 | — | 2026-12-05T06:21:49.382Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxa0yrpz02gmigh4gabcf506/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmxa0yrpz02gmigh4gabcf506/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/devices/cmxa0yrpz02gmigh4gabcf506 | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T06:21:54.830Z | false | 32 | pass | pass |
| DELETE /api/v1/me/parcels/ae52ca9a-8f11-4ef1-b04d-00527af6f3e4 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T06:21:56.045Z | false | 58 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| PATCH /api/v1/me/calendars/connections/4f725348-b417-4daa-83cb-b55d5164b9e2 | 200 | — | 2026-12-05T06:21:56.045Z | false | 35 | pass | pass |
| POST /api/v1/me/calendars/connections/4f725348-b417-4daa-83cb-b55d5164b9e2/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 15 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/4f725348-b417-4daa-83cb-b55d5164b9e2 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists/cmxa0ynj102gfigh4edwaxpcf/items/cmxa0yogh02ghigh4751vh4vt | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/lists/cmxa0ynj102gfigh4edwaxpcf | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/notes/cmxa0ypea02gjigh4ct44vgrx | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre/reminders/cmxa0yqbq02gligh4wyrlnspz | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxa0yk8902gdigh4a981zlre | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 95 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 113 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 142 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 18 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 39 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 12 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T06:22:06.967Z | false | 28 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/a1c81c55-79b0-4985-a9cc-1e11d9a7a4ec | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T06:22:08.788Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T06:22:08.788Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa0z5as02h2igh4tzyis5z4/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T06:21:02.413Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa0xx8y02fligh4egrrtol4 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-9487f0141a445a258f17 | 200 | 1 | 2026-12-05T06:22:03.959Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0z1km0004ighgvals7lq2 | 200 | — | 2026-12-05T06:22:03.959Z | false | 32 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0z1km0004ighgvals7lq2 | 200 | — | 2026-12-05T06:22:03.959Z | false | 24 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 25 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T02:21:01.437Z | false | 59 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T06:21:01.432Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 15 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 27 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T06:22:11.831Z | false | 22 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T06:22:11.844Z | false | 84 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa0xx8y02fligh4egrrtol4 | 200 | 24 | 2026-12-05T06:22:11.943Z | false | 35 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 16 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:22:12.427Z | — | 27 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T06:21:02.453Z | false | 22 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T06:22:14.275Z | false | 38 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa0z9j702i5igh4pae2bqd4 | 200 | — | 2026-12-05T06:22:14.275Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmxa0z9j702i5igh4pae2bqd4/results | 200 | 0 | 2026-12-05T06:22:14.275Z | false | 37 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/me/experiments/cmxa0z9j702i5igh4pae2bqd4/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/experiments/cmxa0z9j702i5igh4pae2bqd4/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 15 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T06:22:16.100Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/releases?version=0.0.0-audit.probef76abbb49cfbd8f4 | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/releases/cmxa0zbe002icigh40y2zynpq/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/translations | 200 | 0 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/narration | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 5 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/coverage | 404 | — | — | — | 23 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/story-summary | 404 | — | — | — | 21 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 19 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 23 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T06:22:20.898Z | false | 18 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/analytics-settings | 200 | — | — | false | 363 | pass | pass |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/feedback | 201 | — | 2026-12-05T06:22:22.102Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa0xx8y02fligh4egrrtol4&paired=true&online=true | 200 | 1 | 2026-12-05T06:22:22.709Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmxa0z83v02i0igh4wmt26n7c | 200 | — | 2026-12-05T06:22:22.709Z | false | 28 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T06:22:23.319Z | false | 27 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa0zgif02izigh4jz3imtib | 200 | — | 2026-12-05T06:22:23.319Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa0z83v02i0igh4wmt26n7c | 200 | 1 | 2026-12-05T06:22:23.319Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa0zgif02izigh4jz3imtib | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T06:22:25.127Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T06:22:25.127Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/broadcasts | 200 | 1 | 2026-12-05T06:22:25.127Z | false | 39 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa0zhwm02j9igh475yq3uiz | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa0z1ks0005ighgbzbv2pc7 | 200 | — | 2026-12-05T06:22:26.343Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T06:22:26.343Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa0z1ks0005ighgbzbv2pc7 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T06:22:22.102Z | false | 56 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa0z1kw0007ighgcarxca0j | 200 | — | 2026-12-05T06:22:03.969Z | false | 27 | pass | pass |
| GET /api/v1/me/devices/cmxa0z83v02i0igh4wmt26n7c/log-consents | 200 | 0 | — | false | 28 | pass | pass |
| POST /api/v1/me/devices/cmxa0z83v02i0igh4wmt26n7c/log-consents | 201 | — | 2026-12-05T06:22:28.157Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmxa0z83v02i0igh4wmt26n7c/log-requests | 202 | — | 2026-12-05T06:22:28.765Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmxa0z83v02i0igh4wmt26n7c/log-requests | 200 | 1 | 2026-12-05T06:22:28.765Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/log-requests | 200 | 1 | 2026-12-05T06:22:28.765Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa0z83v02i0igh4wmt26n7c/log-requests/cmxa0zkpp02jtigh4lpgfz92z/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa0z83v02i0igh4wmt26n7c/log-requests/cmxa0zkpp02jtigh4lpgfz92z | 200 | 1 | 2026-12-05T06:22:28.765Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0z83v02i0igh4wmt26n7c/log-consents/cmxa0zk8s02jpigh4e3m8x1qo | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 13 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T06:22:31.784Z | false | 39 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T06:22:31.784Z | false | 44 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 20 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 22 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T05:00:00.000Z | false | 503 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T06:21:02.509Z | false | 32 | pass | pass |
| GET /api/v1/events/cmxa0xo4g005uigh4pcj1oak5/briefing?language=et | 200 | 4 | — | false | 40 | pass | pass |
| GET /api/v1/events/cmxa0xo4g005uigh4pcj1oak5/briefing?language=en | 200 | 4 | — | false | 41 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T06:20:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T06:20:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 97 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 44 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 16 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 62 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T06:00:49.774Z | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 27 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 74 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T06:21:00.054Z | false | 18 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:21:00.058Z | false | 35 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 14 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 39 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 505 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 23 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 19 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:22:44.023Z | — | 19 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T06:22:45.878Z | false | 45 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T06:22:45.899Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/764441ea-e2e0-4920-b8e3-91c66477aba9 | 200 | — | 2026-12-05T06:22:46.461Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/764441ea-e2e0-4920-b8e3-91c66477aba9/url | 200 | — | 2026-12-05T06:22:46.461Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=764441ea-e2e0-4920-b8e3-91c66477aba9&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=764441ea-e2e0-4920-b8e3-91c66477aba9&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T06:22:46.461Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/764441ea-e2e0-4920-b8e3-91c66477aba9/url | 200 | — | 2026-12-05T06:22:46.461Z | false | 33 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=764441ea-e2e0-4920-b8e3-91c66477aba9&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 31 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/images | 200 | 1 | 2026-12-05T06:22:47.729Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/images/764441ea-e2e0-4920-b8e3-91c66477aba9/url | 200 | — | 2026-12-05T06:22:46.461Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/764441ea-e2e0-4920-b8e3-91c66477aba9 | 204 | — | — | — | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:22:49.480Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/status | 200 | — | 2026-12-05T06:22:44.023Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T06:22:44.023Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmxa0zwhj02kgigh4jos2zdnf | 200 | — | 2026-12-05T06:22:44.023Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/feed | 200 | 87 | 2026-12-05T06:22:50.726Z | false | 631 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/events | 202 | — | — | — | 57 | pass | pass |
| POST /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/heartbeat | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T06:22:51.952Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/actions | 201 | — | 2026-12-05T06:22:52.567Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/actions | 200 | 1 | 2026-12-05T06:22:52.567Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/actions/cmxa1032v02kmigh4yxlyvlyc/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmxa0zwhj02kgigh4jos2zdnf/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T06:21:00.861Z | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T06:21:00.861Z | — | 23 | pass | pass · Unchanged active state. |
| GET /api/v1/s/XKbMlw0_irmZ | 302 | — | — | — | 28 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 58 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0zwhj02kgigh4jos2zdnf | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 320 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 395 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |

Passed 420/421. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
