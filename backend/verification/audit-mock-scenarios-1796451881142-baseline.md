# Isolated mock backend endpoint audit (mock-scenarios-1796451881142-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 71 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 13 | pass | pass |
| GET /health/ready | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 414 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 757 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 9 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 307 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T06:25:04.209Z | false | 14 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T06:24:59.281Z | false | 25 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T06:25:14.771Z | false | 97 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T06:25:14.855Z | false | 34 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T06:24:48.907Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T06:24:48.907Z | false | 15 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 44 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T06:24:44.697Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T06:24:48.907Z | false | 26 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T06:25:15.155Z | false | 67 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 110 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:25:15.456Z | false | 15 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T06:25:15.471Z | false | 15 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T06:25:15.539Z | false | 68 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 25 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T06:24:48.907Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T06:25:17.875Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T06:25:17.875Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T06:25:18.046Z | false | 18 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa137by0001igzkcx6xnqbm | 200 | — | 2026-12-05T06:25:18.046Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa1377602fsigd8z5gjdto9 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 28 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa139je02fuigd8jzb9qb9u | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa139je02fuigd8jzb9qb9u | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 218 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T06:25:23.939Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T06:24:44.697Z | false | 19 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T06:25:25.147Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T06:25:25.147Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa13ct602fyigd80t7r7h72 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T06:25:01.962Z | true | 47 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 17 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 9 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 12 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 10 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T06:25:00.334Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T05:24:59.594Z | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T06:24:59.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T06:24:59.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T06:24:59.594Z | false | 47 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T06:25:01.962Z | false | 52 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T06:24:48.907Z | false | 19 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 16 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 34 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T06:25:00.577Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:20:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T08:15:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T08:25:00.577Z | false | 16 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T06:24:59.594Z | false | 10 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T06:24:59.594Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T06:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796451600/0/0/0.png | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:25:26.436Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T06:25:26.436Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T06:25:26.436Z | — | 16 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa13dsz02g8igd8o55gf28q | 200 | — | 2026-12-05T06:25:26.436Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T06:25:27.710Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmxa13ese0003igzkonjo5s7u/read | 200 | — | 2026-12-05T06:25:27.710Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:25:27.710Z | false | 49 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:25:29.486Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa13g5p02gaigd8zkyhlkp5 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:25:30.699Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T06:25:32.542Z | false | 41 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T06:25:33.139Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/b14a0f46-7de3-49fb-8881-aebc903317ed | 200 | 0 | 2026-12-05T06:25:33.130Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/d525dc9e-a295-4204-b896-993b9fb0430a | 200 | — | 2026-12-05T06:25:32.542Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/b14a0f46-7de3-49fb-8881-aebc903317ed/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa13h3f02gbigd8b43rg8pt/home | 200 | — | 2026-12-05T06:25:33.130Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmxa13h3f02gbigd8b43rg8pt/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa13h3f02gbigd8b43rg8pt/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T06:25:38.583Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa13h3f02gbigd8b43rg8pt/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa13h3f02gbigd8b43rg8pt/home-commands/audit-missing/result | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/b14a0f46-7de3-49fb-8881-aebc903317ed | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T06:25:41.619Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T06:25:41.619Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa13piq02gdigd81t37vo2o | 200 | 0 | 2026-12-05T06:25:41.619Z | false | 10 | pass | pass |
| PATCH /api/v1/households/cmxa13piq02gdigd81t37vo2o | 200 | — | 2026-12-05T06:25:41.619Z | false | 30 | pass | pass |
| GET /api/v1/households/cmxa13piq02gdigd81t37vo2o/space | 200 | — | 2026-12-05T06:25:41.619Z | false | 19 | pass | pass |
| GET /api/v1/households/cmxa13piq02gdigd81t37vo2o/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/invites | 202 | — | 2026-12-05T06:25:42.834Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists | 201 | — | 2026-12-05T06:25:45.861Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists/cmxa13ssk02gfigd8qiroekq6 | 200 | — | 2026-12-05T06:25:45.861Z | false | 36 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists/cmxa13ssk02gfigd8qiroekq6/items | 201 | — | 2026-12-05T06:25:47.069Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists/cmxa13ssk02gfigd8qiroekq6/items/cmxa13tq502ghigd8wbeijxvk | 200 | — | 2026-12-05T06:25:47.069Z | false | 30 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/notes | 201 | — | 2026-12-05T06:25:48.280Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmxa13piq02gdigd81t37vo2o/notes/cmxa13unr02gjigd8lu89znxq | 200 | — | 2026-12-05T06:25:48.280Z | false | 28 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/reminders | 201 | — | 2026-12-05T06:25:49.503Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmxa13piq02gdigd81t37vo2o/reminders/cmxa13vlq02gligd8fcw3qq6y | 200 | — | 2026-12-05T06:25:49.503Z | false | 29 | pass | pass |
| POST /api/v1/households/cmxa13piq02gdigd81t37vo2o/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:25:51.320Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmxa13piq02gdigd81t37vo2o/devices/cmxa13x0802gmigd87obzpus7 | 200 | — | 2026-12-05T06:25:41.619Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmxa13x0802gmigd87obzpus7/household | 200 | — | 2026-12-05T06:25:49.503Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmxa13x0802gmigd87obzpus7/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa13x0802gmigd87obzpus7/household/actions | 200 | — | — | false | 53 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/devices/cmxa13x0802gmigd87obzpus7 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T06:25:54.964Z | false | 38 | pass | pass |
| DELETE /api/v1/me/parcels/f9ca88d5-9fac-486e-901d-92f1b6d0fe78 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T06:25:56.178Z | false | 71 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 33 | pass | pass |
| PATCH /api/v1/me/calendars/connections/fd71a083-f344-4b49-9d06-7a32b9e46665 | 200 | — | 2026-12-05T06:25:56.178Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/fd71a083-f344-4b49-9d06-7a32b9e46665/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fd71a083-f344-4b49-9d06-7a32b9e46665 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists/cmxa13ssk02gfigd8qiroekq6/items/cmxa13tq502ghigd8wbeijxvk | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/lists/cmxa13ssk02gfigd8qiroekq6 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/notes/cmxa13unr02gjigd8lu89znxq | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o/reminders/cmxa13vlq02gligd8fcw3qq6y | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxa13piq02gdigd81t37vo2o | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 101 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 108 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 87 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 84 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 150 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 18 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 29 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 41 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 6 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T06:26:07.110Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/406a47bb-5b6f-4862-b23b-ce94e1927070 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T06:26:08.938Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T06:26:08.938Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa14all02h2igd8aam3pbxd/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T06:25:01.868Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa132i902fligd8vce3zkjz | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-cf2d0b6b6eb29bbd1e90 | 200 | 1 | 2026-12-05T06:26:04.090Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmxa146uy0004igzke1uhjjtx | 200 | — | 2026-12-05T06:26:04.090Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmxa146uy0004igzke1uhjjtx | 200 | — | 2026-12-05T06:26:04.090Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 28 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T02:25:00.959Z | false | 43 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T06:25:00.954Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T06:26:11.973Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T06:26:11.986Z | false | 79 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa132i902fligd8vce3zkjz | 200 | 24 | 2026-12-05T06:26:12.071Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 28 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:26:12.570Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T06:25:01.910Z | false | 21 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T06:26:14.388Z | false | 19 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa14et002i5igd81f07aett | 200 | — | 2026-12-05T06:26:14.388Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmxa14et002i5igd81f07aett/results | 200 | 0 | 2026-12-05T06:26:14.388Z | false | 41 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/me/experiments/cmxa14et002i5igd81f07aett/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/experiments/cmxa14et002i5igd81f07aett/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T06:26:16.230Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/releases?version=0.0.0-audit.probeaefb6622b5c9b3ee | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/releases/cmxa14gof02icigd80svllte4/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/translations | 200 | 0 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 18 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/coverage | 404 | — | — | — | 18 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 20 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T06:26:21.058Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/analytics-settings | 200 | — | — | false | 534 | pass | pass |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/analytics/events | 202 | — | — | false | 47 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/feedback | 201 | — | 2026-12-05T06:26:22.269Z | false | 26 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/feature-flags | 200 | 49 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa132i902fligd8vce3zkjz&paired=true&online=true | 200 | 1 | 2026-12-05T06:26:22.860Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmxa14dei02i0igd8wzuss3u6 | 200 | — | 2026-12-05T06:26:22.860Z | false | 27 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T06:26:23.469Z | false | 31 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa14lt902izigd8ib1b9jyd | 200 | — | 2026-12-05T06:26:23.469Z | false | 32 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa14dei02i0igd8wzuss3u6 | 200 | 1 | 2026-12-05T06:26:23.469Z | false | 30 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa14lt902izigd8ib1b9jyd | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T06:26:25.298Z | false | 30 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T06:26:25.298Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/broadcasts | 200 | 1 | 2026-12-05T06:26:25.298Z | false | 73 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa14n8102j9igd8rnbvjyiz | 204 | — | — | — | 23 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa146v30005igzkboazz2zm | 200 | — | 2026-12-05T06:26:26.505Z | false | 35 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T06:26:26.505Z | false | 26 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa146v30005igzkboazz2zm | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T06:26:22.269Z | false | 69 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa146v80007igzk7iapalf1 | 200 | — | 2026-12-05T06:26:04.101Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmxa14dei02i0igd8wzuss3u6/log-consents | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/devices/cmxa14dei02i0igd8wzuss3u6/log-consents | 201 | — | 2026-12-05T06:26:28.320Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmxa14dei02i0igd8wzuss3u6/log-requests | 202 | — | 2026-12-05T06:26:28.932Z | false | 33 | pass | pass |
| GET /api/v1/admin/devices/cmxa14dei02i0igd8wzuss3u6/log-requests | 200 | 1 | 2026-12-05T06:26:28.932Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/log-requests | 200 | 1 | 2026-12-05T06:26:28.932Z | false | 25 | pass | pass |
| POST /api/v1/devices/cmxa14dei02i0igd8wzuss3u6/log-requests/cmxa14q0z02jtigd8mflcwjzq/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa14dei02i0igd8wzuss3u6/log-requests/cmxa14q0z02jtigd8mflcwjzq | 200 | 1 | 2026-12-05T06:26:28.932Z | false | 16 | pass | pass |
| DELETE /api/v1/me/devices/cmxa14dei02i0igd8wzuss3u6/log-consents/cmxa14pk002jpigd82c47w9ua | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 16 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T06:26:31.954Z | false | 48 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T06:26:31.954Z | false | 71 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 39 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T05:00:00.000Z | false | 596 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T06:25:01.962Z | false | 46 | pass | pass |
| GET /api/v1/events/cmxa12stx005uigd8v4d75t86/briefing?language=et | 200 | 4 | — | false | 47 | pass | pass |
| GET /api/v1/events/cmxa12stx005uigd8v4d75t86/briefing?language=en | 200 | 4 | — | false | 33 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T06:24:00.000Z | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T06:24:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 20 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 142 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 89 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 16 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 48 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T06:04:48.907Z | false | 31 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 80 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T06:24:59.453Z | false | 29 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:24:59.459Z | false | 34 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 16 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 14 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 44 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 53 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 458 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 15 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:26:44.443Z | — | 17 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T06:26:46.269Z | false | 31 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T06:26:46.286Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/4e8df9f4-0bfe-4553-81e5-6fea0c8f52db | 200 | — | 2026-12-05T06:26:46.858Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/4e8df9f4-0bfe-4553-81e5-6fea0c8f52db/url | 200 | — | 2026-12-05T06:26:46.858Z | false | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=4e8df9f4-0bfe-4553-81e5-6fea0c8f52db&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=4e8df9f4-0bfe-4553-81e5-6fea0c8f52db&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T06:26:46.858Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/4e8df9f4-0bfe-4553-81e5-6fea0c8f52db/url | 200 | — | 2026-12-05T06:26:46.858Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=4e8df9f4-0bfe-4553-81e5-6fea0c8f52db&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/images | 200 | 1 | 2026-12-05T06:26:48.098Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa151zv02kgigd8mloenm62/images/4e8df9f4-0bfe-4553-81e5-6fea0c8f52db/url | 200 | — | 2026-12-05T06:26:46.858Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/4e8df9f4-0bfe-4553-81e5-6fea0c8f52db | 204 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:26:49.879Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/status | 200 | — | 2026-12-05T06:26:44.443Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T06:26:44.443Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmxa151zv02kgigd8mloenm62 | 200 | — | 2026-12-05T06:26:44.443Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| PUT /api/v1/devices/cmxa151zv02kgigd8mloenm62/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/feed | 200 | 87 | 2026-12-05T06:26:51.137Z | false | 703 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa151zv02kgigd8mloenm62/events | 202 | — | — | — | 59 | pass | pass |
| POST /api/v1/devices/cmxa151zv02kgigd8mloenm62/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T06:26:52.434Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa151zv02kgigd8mloenm62/actions | 201 | — | 2026-12-05T06:26:53.046Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/actions | 200 | 1 | 2026-12-05T06:26:53.046Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa151zv02kgigd8mloenm62/actions/cmxa158mu02kmigd80kottd4b/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmxa151zv02kgigd8mloenm62/update?version=7.0.0&channel=stable | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T06:25:00.322Z | false | 14 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T06:25:00.322Z | — | 21 | pass | pass · Unchanged active state. |
| GET /api/v1/s/WyhFXzyIC2Aq | 302 | — | — | — | 40 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 7 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 98 | pass | pass |
| DELETE /api/v1/me/devices/cmxa151zv02kgigd8mloenm62 | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 334 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 341 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |

Passed 421/421. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
