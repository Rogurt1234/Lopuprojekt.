# Real backend endpoint audit (frontend-ready-capabilities-diagnostic)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 473 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 1083 | pass | pass |
| GET /health/ready | 200 | — | — | — | 1021 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2768 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T18:09:56.167Z | false | 157 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 14 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 276 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T17:37:57.000Z | true | 3256 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T18:06:00.000Z | true | 52 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 92 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 48 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 41 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 579 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 81 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T18:02:00.000Z | false | 3728 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 1158 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 454 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 253 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 173 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 136 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 538 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 348 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 36 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 59 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 467 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T18:06:00.000Z | — | 20 | pass | pass |
| DELETE /api/v1/me/saved/cmx9atu2y00ctig1oluxev5zt | 204 | — | — | — | 194 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T18:10:27.815Z | — | 670 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T18:10:27.815Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T18:10:28.151Z | false | 35 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9au7cn0001ig2ob34ccafo | 200 | — | 2026-12-04T18:10:28.151Z | — | 32 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9au79200f3ig1oauuon3u5 | 204 | — | — | — | 346 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 87 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 48 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 49 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9au9e300g1ig1ovuyr3shk | 200 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9au9e300g1ig1ovuyr3shk | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 2659 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T18:10:35.891Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T18:02:00.000Z | false | 34 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T18:10:37.090Z | — | 19 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T18:10:37.090Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9aue8y00geig1ofwfstjru | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T18:10:35.614Z | — | 22 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T18:10:35.614Z | false | 29 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 26 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 45 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T18:06:00.000Z | false | 93 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-04T11:07:07.348Z | false | 52 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 221 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1209 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 27 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 2276 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 114 | 2026-12-04T00:00:00.000Z | false | 261 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 308 | 2026-12-04T17:12:34.000Z | false | 2578 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 29 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T16:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T16:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 112 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T18:02:00.000Z | true | 169 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T18:02:00.000Z | true | 278 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T18:02:00.000Z | false | 108 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 159 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 786 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T18:00:00.000Z | false | 682 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:10:00.000Z | false | 295 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T20:00:00.000Z | false | 399 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T17:50:20.000Z | true | 623 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T15:37:37.207Z | false | 27 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T18:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:02:00.000Z | false | 3567 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:10:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796407800/0/0/0.png | 200 | — | — | — | 204 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:10:52.217Z | — | 26 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T18:10:52.217Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T18:10:52.217Z | — | 22 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9aupx400grig1oeu0qqgrl | 200 | — | 2026-12-04T18:10:52.217Z | — | 18 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T18:10:53.495Z | false | 24 | pass | pass |
| POST /api/v1/me/notifications/cmx9auqwn0003ig2ovajndhdw/read | 200 | — | 2026-12-04T18:10:53.495Z | — | 47 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T18:10:53.495Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 8040 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 28 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:10:55.236Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9aus9000guig1okar7uizp | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 52 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 184 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:10:56.464Z | — | 50 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T18:10:58.438Z | false | 235 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T18:10:58.898Z | false | 104 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/e3384f9a-6dd7-441f-a0ef-1f3e221394d6 | 200 | 0 | 2026-12-04T18:10:58.878Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/1a58a964-e084-4aa0-8dcb-40e7fb3b6b53 | 200 | — | 2026-12-04T18:10:58.438Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 137 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/e3384f9a-6dd7-441f-a0ef-1f3e221394d6/switch | 409 | — | — | — | 1245 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 2121 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 336 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 905 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 409 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 442 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9aut7400gvig1o33ezpyxl/home | 200 | — | 2026-12-04T18:10:58.878Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9aut7400gvig1o33ezpyxl/home/actions | 409 | — | — | — | 317 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9aut7400gvig1o33ezpyxl/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T18:11:07.530Z | false | 26 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9aut7400gvig1o33ezpyxl/home-commands/claim | 200 | — | — | false | 30 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9aut7400gvig1o33ezpyxl/home-commands/audit-missing/result | 404 | — | — | — | 155 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/e3384f9a-6dd7-441f-a0ef-1f3e221394d6 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 201 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T18:11:10.555Z | false | 25 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T18:11:10.555Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9av42j00hbig1okoe5xgoc | 200 | 0 | 2026-12-04T18:11:10.555Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9av42j00hbig1okoe5xgoc | 200 | — | 2026-12-04T18:11:10.555Z | false | 187 | pass | pass |
| GET /api/v1/households/cmx9av42j00hbig1okoe5xgoc/space | 200 | — | 2026-12-04T18:11:10.555Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9av42j00hbig1okoe5xgoc/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/invites/missing | 204 | — | — | — | 131 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/transfer | 400 | — | — | — | 74 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists | 201 | — | 2026-12-04T18:11:14.833Z | false | 109 | pass | pass |
| PATCH /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists/cmx9av7dd00hdig1oad4drqlr | 200 | — | 2026-12-04T18:11:14.833Z | false | 65 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists/cmx9av7dd00hdig1oad4drqlr/items | 201 | — | 2026-12-04T18:11:16.007Z | false | 70 | pass | pass |
| PATCH /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists/cmx9av7dd00hdig1oad4drqlr/items/cmx9av89z00hgig1ohn7kb5i8 | 200 | — | 2026-12-04T18:11:16.007Z | false | 85 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/notes | 201 | — | 2026-12-04T18:11:17.217Z | false | 66 | pass | pass |
| PATCH /api/v1/households/cmx9av42j00hbig1okoe5xgoc/notes/cmx9av97k00hiig1o8tureluw | 200 | — | 2026-12-04T18:11:17.217Z | false | 65 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/reminders | 201 | — | 2026-12-04T18:11:18.422Z | false | 61 | pass | pass |
| PATCH /api/v1/households/cmx9av42j00hbig1okoe5xgoc/reminders/cmx9ava5200hkig1o17nn0t5f | 200 | — | 2026-12-04T18:11:18.422Z | false | 68 | pass | pass |
| POST /api/v1/households/cmx9av42j00hbig1okoe5xgoc/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:11:20.248Z | — | 37 | pass | pass |
| PUT /api/v1/households/cmx9av42j00hbig1okoe5xgoc/devices/cmx9avbjr00hmig1ov9g9sui8 | 200 | — | 2026-12-04T18:11:10.555Z | false | 82 | pass | pass |
| GET /api/v1/devices/cmx9avbjr00hmig1ov9g9sui8/household | 200 | — | 2026-12-04T18:11:18.422Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9avbjr00hmig1ov9g9sui8/agenda | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9avbjr00hmig1ov9g9sui8/household/actions | 200 | — | — | false | 72 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/devices/cmx9avbjr00hmig1ov9g9sui8 | 204 | — | — | — | 88 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T18:11:23.876Z | false | 80 | pass | pass |
| DELETE /api/v1/me/parcels/264d2cfc-5e79-44b5-92aa-06c9faa08b89 | 204 | — | — | — | 75 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T18:11:25.175Z | false | 604 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 308 | pass | pass |
| PATCH /api/v1/me/calendars/connections/18a0cf8c-465e-47aa-a441-e5f2ecddd64d | 200 | — | 2026-12-04T18:11:25.175Z | false | 64 | pass | pass |
| POST /api/v1/me/calendars/connections/18a0cf8c-465e-47aa-a441-e5f2ecddd64d/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 135 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/18a0cf8c-465e-47aa-a441-e5f2ecddd64d | 204 | — | — | — | 66 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists/cmx9av7dd00hdig1oad4drqlr/items/cmx9av89z00hgig1ohn7kb5i8 | 204 | — | — | — | 212 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/lists/cmx9av7dd00hdig1oad4drqlr | 204 | — | — | — | 59 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/notes/cmx9av97k00hiig1o8tureluw | 204 | — | — | — | 153 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc/reminders/cmx9ava5200hkig1o17nn0t5f | 204 | — | — | — | 62 | pass | pass |
| DELETE /api/v1/households/cmx9av42j00hbig1okoe5xgoc | 204 | — | — | — | 131 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 82 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 157 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T18:05:00.317Z | false | 1354 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 187 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 28 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 342 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 349 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 81 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 16 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 190 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 117 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 233 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 111 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 32 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T18:11:38.127Z | false | 38 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/c67c7594-b37a-4f5a-879a-d7d45ca95b79 | 204 | — | — | — | 35 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T18:11:39.914Z | false | 27 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T18:11:39.914Z | false | 9 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9avqq200i6ig1osuy9z15j/label | 200 | — | — | false | 73 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 65 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9au4rr00evig1oqmed6egv | 200 | — | — | false | 55 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c2f5160e0199ebc47fdb | 200 | 1 | 2026-12-04T18:11:34.874Z | false | 200 | pass | pass |
| PATCH /api/v1/admin/users/cmx9avmu20004ig2oxwivxfls | 200 | — | 2026-12-04T18:11:34.874Z | false | 107 | pass | pass |
| PATCH /api/v1/admin/users/cmx9avmu20004ig2oxwivxfls | 200 | — | 2026-12-04T18:11:34.874Z | false | 37 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 190 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T18:10:49.615Z | false | 731 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 4 | 2026-12-04T18:01:05.563Z | false | 28 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 48 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T18:11:40.123Z | false | 72 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T18:11:43.324Z | false | 45 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 34 | 2026-12-04T18:11:43.369Z | false | 85 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9au4rr00evig1oqmed6egv | 200 | 23 | 2026-12-04T18:11:43.481Z | false | 72 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 66 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:11:43.918Z | — | 60 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 32 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T18:11:45.774Z | false | 50 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9avv8t00jbig1oimquffv7 | 200 | — | 2026-12-04T18:11:45.774Z | false | 43 | pass | pass |
| GET /api/v1/admin/experiments/cmx9avv8t00jbig1oimquffv7/results | 200 | 0 | 2026-12-04T18:11:45.774Z | false | 53 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 35 | pass | pass |
| POST /api/v1/me/experiments/cmx9avv8t00jbig1oimquffv7/events | 202 | — | — | false | 20 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/experiments | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/experiments/cmx9avv8t00jbig1oimquffv7/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T18:11:47.628Z | false | 39 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/releases?version=0.0.0-audit.probe912d1ec80c94a79b | 200 | 0 | — | false | 35 | pass | pass |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/releases/cmx9avx3r00jiig1obxrm29ya/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9atu2y00ctig1oluxev5zt/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/translations | 200 | 1 | — | false | 81 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9au1rz00etig1ocbxpna4g/briefing/audio?lang=et | 200 | — | — | false | 102 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 32 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/narration | 200 | — | — | false | 85 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 6 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9au1rz00etig1ocbxpna4g/coverage | 200 | 2 | 2026-12-04T17:53:33.000Z | false | 228 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/coverage | 200 | 2 | 2026-12-04T17:53:33.000Z | false | 62 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9aabbt0011ig2ogasaz6st/summary | 200 | 3 | 2026-12-04T13:15:14.000Z | false | 69 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/story-summary | 200 | 3 | 2026-12-04T13:15:14.000Z | false | 73 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T18:10:02.513Z | false | 24 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T11:53:07.432Z | false | 38 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 8 | 2026-12-04T11:53:07.502Z | false | 44 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T18:11:54.815Z | false | 44 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/analytics-settings | 200 | — | — | false | 52 | pass | pass |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/analytics/events | 202 | — | — | false | 20 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/feedback | 201 | — | 2026-12-04T18:11:56.002Z | false | 21 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9au4rr00evig1oqmed6egv&paired=true&online=true | 200 | 1 | 2026-12-04T18:11:56.605Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx9avtt900j5ig1og07vhbu0 | 200 | — | 2026-12-04T18:11:56.605Z | false | 25 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T18:11:57.221Z | false | 35 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9aw42t00k7ig1o6sq4f3r8 | 200 | — | 2026-12-04T18:11:57.221Z | false | 31 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9avtt900j5ig1og07vhbu0 | 200 | 1 | 2026-12-04T18:11:57.221Z | false | 27 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9aw42t00k7ig1o6sq4f3r8 | 204 | — | — | — | 30 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T18:11:59.043Z | false | 36 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T18:11:59.043Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/broadcasts | 200 | 1 | 2026-12-04T18:11:59.043Z | false | 37 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9aw5hf00khig1oe5mk7tcw | 204 | — | — | — | 28 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9avmuj0005ig2ow236cqoq | 200 | — | 2026-12-04T18:12:02.029Z | false | 1815 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T18:12:02.029Z | false | 446 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9avmuj0005ig2ow236cqoq | 204 | — | — | — | 234 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T18:11:56.002Z | false | 201 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9avmuv0007ig2oyoqwehn5 | 200 | — | 2026-12-04T18:11:34.903Z | false | 540 | pass | pass |
| GET /api/v1/me/devices/cmx9avtt900j5ig1og07vhbu0/log-consents | 200 | 0 | — | false | 27 | pass | pass |
| POST /api/v1/me/devices/cmx9avtt900j5ig1og07vhbu0/log-consents | 201 | — | 2026-12-04T18:12:03.726Z | false | 21 | pass | pass |
| POST /api/v1/admin/devices/cmx9avtt900j5ig1og07vhbu0/log-requests | 202 | — | 2026-12-04T18:12:04.349Z | false | 38 | pass | pass |
| GET /api/v1/admin/devices/cmx9avtt900j5ig1og07vhbu0/log-requests | 200 | 1 | 2026-12-04T18:12:04.349Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/log-requests | 200 | 1 | 2026-12-04T18:12:04.349Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9avtt900j5ig1og07vhbu0/log-requests/cmx9aw9ks00ldig1odvzslb7g/result | 200 | — | — | false | 24 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9avtt900j5ig1og07vhbu0/log-requests/cmx9aw9ks00ldig1odvzslb7g | 200 | 1 | 2026-12-04T18:12:04.349Z | false | 20 | pass | pass |
| DELETE /api/v1/me/devices/cmx9avtt900j5ig1og07vhbu0/log-consents/cmx9aw93i00l9ig1o33uq3z47 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 68 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 152 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 62 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 70 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 250 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 108 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 47 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 411 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 23 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 150 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:12:15.386Z | — | 139 | pass | pass |
| GET /api/v1/devices/cmx9awi3d00lpig1oybvug97e/status | 200 | — | 2026-12-04T18:12:15.386Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T18:12:15.386Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmx9awi3d00lpig1oybvug97e | 200 | — | 2026-12-04T18:12:15.386Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9awi3d00lpig1oybvug97e/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9awi3d00lpig1oybvug97e/display-settings | 200 | 11 | — | — | 106 | pass | pass |
| GET /api/v1/devices/cmx9awi3d00lpig1oybvug97e/feed | 200 | 80 | 2026-12-04T18:12:17.793Z | false | 4039 | pass | pass |
| POST /api/v1/devices/cmx9awi3d00lpig1oybvug97e/events | 202 | — | — | — | 95 | pass | pass |
| POST /api/v1/devices/cmx9awi3d00lpig1oybvug97e/heartbeat | 200 | 0 | — | — | 140 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T18:12:22.555Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmx9awi3d00lpig1oybvug97e/actions | 201 | — | 2026-12-04T18:12:23.043Z | — | 34 | pass | pass |
| GET /api/v1/devices/cmx9awi3d00lpig1oybvug97e/actions | 200 | 1 | 2026-12-04T18:12:23.043Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9awi3d00lpig1oybvug97e/actions/cmx9awo0300miig1op84m3oru/ack | 200 | — | — | — | 102 | pass | pass |
| GET /api/v1/devices/cmx9awi3d00lpig1oybvug97e/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 46 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/iJPxW0sWbJM2 | 302 | — | — | — | 36 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T18:12:24.886Z | false | 60 | pass | pass |
| DELETE /api/v1/me/devices/cmx9awi3d00lpig1oybvug97e | 204 | — | — | — | 41 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 429 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T18:02:00.000Z | false | 3248 | pass | pass |
| GET /api/v1/events/cmx9a45df00gsig18mlwqpc50/briefing?language=et | 200 | 4 | — | false | 93 | pass | pass |
| GET /api/v1/events/cmx9a45df00gsig18mlwqpc50/briefing?language=en | 200 | 4 | — | false | 85 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 46 | 2026-12-04T18:11:33.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-04T18:12:31.000Z | false | 399 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 800 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 5 | — | true | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 696 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 2 | — | true | 66 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 296 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 12 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 714 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 59 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 85 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 383/383. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
