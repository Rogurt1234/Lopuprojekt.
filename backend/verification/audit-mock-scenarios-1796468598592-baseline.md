# Isolated mock backend endpoint audit (mock-scenarios-1796468598592-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 153 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 29 | pass | pass |
| GET /health/ready | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 533 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 408 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 864 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 8 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 362 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:03:45.162Z | false | 17 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 328 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:03:38.761Z | false | 30 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:03:58.482Z | false | 126 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | false | 563 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | false | 322 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:03:59.509Z | false | 32 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T11:03:26.242Z | false | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:03:26.242Z | false | 19 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 21 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 59 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 100 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T11:03:22.175Z | false | 16 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T11:03:26.242Z | false | 41 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 15 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T11:04:00.018Z | false | 133 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 11 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 57 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 18 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 17 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 23 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 133 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 5 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 15 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:04:00.590Z | false | 20 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:04:00.610Z | false | 20 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:04:00.640Z | false | 29 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 31 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 42 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:03:26.242Z | — | 12 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:04:03.011Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:04:03.011Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:04:03.182Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmxab1oj20001ignw834or45q | 200 | — | 2026-12-05T11:04:03.182Z | — | 26 | pass | pass |
| DELETE /api/v1/me/alerts/cmxab1oeb02fsigbgaly5ho87 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 21 | pass | pass |
| PUT /api/v1/me/portfolio/cmxab1qqq02fuigbgsln6aa7o | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxab1qqq02fuigbgsln6aa7o | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 42 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 41 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 194 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:04:09.689Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:03:22.175Z | false | 17 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:04:10.895Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:04:10.895Z | — | 10 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxab1uhb02fyigbgzulnhx01 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 5 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:03:42.377Z | true | 55 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 20 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 12 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 12 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 12 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 14 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 12 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:03:40.645Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:03:39.171Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:03:39.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:03:39.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 21 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:03:39.171Z | false | 69 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T11:03:42.377Z | false | 81 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:03:26.242Z | false | 40 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 22 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 15 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:03:40.877Z | false | 25 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 11 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T11:03:39.171Z | false | 25 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 10 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 23 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796468400/0/0/0.png | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:04:12.365Z | — | 23 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:04:12.365Z | false | 8 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:04:12.365Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxab1vm402g8igbghy02eaxh | 200 | — | 2026-12-05T11:04:12.365Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:04:13.609Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmxab1wko0003ignwsy26awwv/read | 200 | — | 2026-12-05T11:04:13.609Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:04:13.609Z | false | 40 | pass | pass · Replay strictly after Last-Event-ID 10 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:04:15.384Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxab1xxz02gaigbgu5unjajs | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:04:16.595Z | — | 24 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 12 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:04:18.431Z | false | 47 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:04:19.033Z | false | 46 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/2e077746-a7d2-4dc6-bbc0-cf0850e3f118 | 200 | 0 | 2026-12-05T11:04:19.024Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/2afda4fd-41a5-4ac4-a29f-144be34c5e4d | 200 | — | 2026-12-05T11:04:18.431Z | false | 7 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/2e077746-a7d2-4dc6-bbc0-cf0850e3f118/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxab1yvm02gbigbggdzo23f8/home | 200 | — | 2026-12-05T11:04:19.024Z | false | 18 | pass | pass |
| POST /api/v1/devices/cmxab1yvm02gbigbggdzo23f8/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxab1yvm02gbigbggdzo23f8/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:04:24.452Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxab1yvm02gbigbggdzo23f8/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxab1yvm02gbigbggdzo23f8/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/2e077746-a7d2-4dc6-bbc0-cf0850e3f118 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:04:27.469Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:04:27.469Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxab279o02gdigbgbuoo96o8 | 200 | 0 | 2026-12-05T11:04:27.469Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmxab279o02gdigbgbuoo96o8 | 200 | — | 2026-12-05T11:04:27.469Z | false | 28 | pass | pass |
| GET /api/v1/households/cmxab279o02gdigbgbuoo96o8/space | 200 | — | 2026-12-05T11:04:27.469Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxab279o02gdigbgbuoo96o8/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/invites | 202 | — | 2026-12-05T11:04:28.675Z | false | 20 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/transfer | 400 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists | 201 | — | 2026-12-05T11:04:31.692Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists/cmxab2aj002gfigbg3sz7zkv9 | 200 | — | 2026-12-05T11:04:31.692Z | false | 56 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists/cmxab2aj002gfigbg3sz7zkv9/items | 201 | — | 2026-12-05T11:04:32.901Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists/cmxab2aj002gfigbg3sz7zkv9/items/cmxab2bgl02ghigbgm3sgdpbl | 200 | — | 2026-12-05T11:04:32.901Z | false | 32 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/notes | 201 | — | 2026-12-05T11:04:34.122Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmxab279o02gdigbgbuoo96o8/notes/cmxab2ceh02gjigbgld48qfqg | 200 | — | 2026-12-05T11:04:34.122Z | false | 31 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/reminders | 201 | — | 2026-12-05T11:04:35.328Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmxab279o02gdigbgbuoo96o8/reminders/cmxab2dc002gligbg7220b42y | 200 | — | 2026-12-05T11:04:35.328Z | false | 254 | pass | pass |
| POST /api/v1/households/cmxab279o02gdigbgbuoo96o8/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:04:37.134Z | — | 31 | pass | pass |
| PUT /api/v1/households/cmxab279o02gdigbgbuoo96o8/devices/cmxab2eq502gmigbglrswrsj2 | 200 | — | 2026-12-05T11:04:27.469Z | false | 69 | pass | pass |
| GET /api/v1/devices/cmxab2eq502gmigbglrswrsj2/household | 200 | — | 2026-12-05T11:04:35.328Z | false | 29 | pass | pass |
| GET /api/v1/devices/cmxab2eq502gmigbglrswrsj2/agenda | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/devices/cmxab2eq502gmigbglrswrsj2/household/actions | 200 | — | — | false | 97 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/devices/cmxab2eq502gmigbglrswrsj2 | 204 | — | — | — | 69 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:04:40.782Z | false | 57 | pass | pass |
| DELETE /api/v1/me/parcels/d2fdfff4-9c87-44f1-a8f5-bef9651a05f8 | 204 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:04:41.989Z | false | 106 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 55 | pass | pass |
| PATCH /api/v1/me/calendars/connections/aac7334c-2153-45fa-ac8f-479d5d6f7311 | 200 | — | 2026-12-05T11:04:41.989Z | false | 46 | pass | pass |
| POST /api/v1/me/calendars/connections/aac7334c-2153-45fa-ac8f-479d5d6f7311/events | 503 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 24 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 27 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/aac7334c-2153-45fa-ac8f-479d5d6f7311 | 204 | — | — | — | 46 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists/cmxab2aj002gfigbg3sz7zkv9/items/cmxab2bgl02ghigbgm3sgdpbl | 204 | — | — | — | 81 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/lists/cmxab2aj002gfigbg3sz7zkv9 | 204 | — | — | — | 69 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/notes/cmxab2ceh02gjigbgld48qfqg | 204 | — | — | — | 68 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8/reminders/cmxab2dc002gligbg7220b42y | 204 | — | — | — | 56 | pass | pass |
| DELETE /api/v1/households/cmxab279o02gdigbgbuoo96o8 | 204 | — | — | — | 56 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 104 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 204 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 22 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 8 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 7 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 25 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 46 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 53 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 62 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 68 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 12 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 36 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:04:52.988Z | false | 47 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/f04f1a40-5c3d-4af5-8ddf-31e5b153cf38 | 204 | — | — | — | 32 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:04:54.793Z | false | 22 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:04:54.793Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmxab2scp02h2igbg912wusm8/label | 200 | — | — | false | 30 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:03:42.258Z | false | 38 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxab1iik02fligbg21iv5lqi | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-a569cbb0e475209453bc | 200 | 1 | 2026-12-05T11:04:49.988Z | false | 111 | pass | pass |
| PATCH /api/v1/admin/users/cmxab2on80004ignwaf2r7jd7 | 200 | — | 2026-12-05T11:04:49.988Z | false | 36 | pass | pass |
| PATCH /api/v1/admin/users/cmxab2on80004ignwaf2r7jd7 | 200 | — | 2026-12-05T11:04:49.988Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 51 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:03:41.256Z | false | 75 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:03:41.250Z | false | 25 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 25 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 43 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:04:57.818Z | false | 33 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:04:57.843Z | false | 128 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxab1iik02fligbg21iv5lqi | 200 | 24 | 2026-12-05T11:04:57.976Z | false | 36 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 40 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:04:58.413Z | — | 36 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:03:42.306Z | false | 23 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:05:00.253Z | false | 33 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxab2wkd02i5igbgs5zmeccn | 200 | — | 2026-12-05T11:05:00.253Z | false | 54 | pass | pass |
| GET /api/v1/admin/experiments/cmxab2wkd02i5igbgs5zmeccn/results | 200 | 0 | 2026-12-05T11:05:00.253Z | false | 84 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 41 | pass | pass |
| POST /api/v1/me/experiments/cmxab2wkd02i5igbgs5zmeccn/events | 202 | — | — | false | 23 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/experiments | 200 | 0 | — | false | 32 | pass | pass |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/experiments/cmxab2wkd02i5igbgs5zmeccn/events | 202 | — | — | false | 74 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:05:02.149Z | false | 39 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/releases?version=0.0.0-audit.probe05b632ad8a542ce1 | 200 | 0 | — | false | 50 | pass | pass |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/releases/cmxab2yfp02icigbgd3bqqcsq/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/translations | 200 | 0 | — | false | 42 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 20 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/narration | 200 | — | — | false | 51 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 6 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 9 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/coverage | 404 | — | — | — | 41 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 9 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/story-summary | 404 | — | — | — | 36 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 26 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 40 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 57 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:05:06.925Z | false | 33 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/analytics-settings | 200 | — | — | false | 542 | pass | pass |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/analytics/events | 202 | — | — | false | 56 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/feedback | 201 | — | 2026-12-05T11:05:08.125Z | false | 24 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/feature-flags | 200 | 49 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/heartbeat | 200 | 0 | — | — | 26 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxab1iik02fligbg21iv5lqi&paired=true&online=true | 200 | 1 | 2026-12-05T11:05:08.730Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmxab2v5902i0igbgb8wl60tl | 200 | — | 2026-12-05T11:05:08.730Z | false | 31 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:05:09.344Z | false | 36 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxab33kw02izigbg1od11cdr | 200 | — | 2026-12-05T11:05:09.344Z | false | 35 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxab2v5902i0igbgb8wl60tl | 200 | 1 | 2026-12-05T11:05:09.344Z | false | 31 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxab33kw02izigbg1od11cdr | 204 | — | — | — | 34 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:05:11.167Z | false | 41 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:05:11.167Z | false | 53 | pass | pass |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/broadcasts | 200 | 1 | 2026-12-05T11:05:11.167Z | false | 73 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxab34zj02j9igbgssedhc7v | 204 | — | — | — | 32 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxab2onq0005ignwb8f18qk1 | 200 | — | 2026-12-05T11:05:12.383Z | false | 60 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:05:12.383Z | false | 174 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxab2onq0005ignwb8f18qk1 | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:05:08.125Z | false | 92 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxab2ooc0007ignwbrb42nlr | 200 | — | 2026-12-05T11:04:50.028Z | false | 33 | pass | pass |
| GET /api/v1/me/devices/cmxab2v5902i0igbgb8wl60tl/log-consents | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/me/devices/cmxab2v5902i0igbgb8wl60tl/log-consents | 201 | — | 2026-12-05T11:05:14.183Z | false | 26 | pass | pass |
| POST /api/v1/admin/devices/cmxab2v5902i0igbgb8wl60tl/log-requests | 202 | — | 2026-12-05T11:05:14.808Z | false | 44 | pass | pass |
| GET /api/v1/admin/devices/cmxab2v5902i0igbgb8wl60tl/log-requests | 200 | 1 | 2026-12-05T11:05:14.808Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/log-requests | 200 | 1 | 2026-12-05T11:05:14.808Z | false | 24 | pass | pass |
| POST /api/v1/devices/cmxab2v5902i0igbgb8wl60tl/log-requests/cmxab37so02jtigbg8d4m7zo7/result | 200 | — | — | false | 43 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxab2v5902i0igbgb8wl60tl/log-requests/cmxab37so02jtigbg8d4m7zo7 | 200 | 1 | 2026-12-05T11:05:14.808Z | false | 26 | pass | pass |
| DELETE /api/v1/me/devices/cmxab2v5902i0igbgb8wl60tl/log-consents/cmxab37bb02jpigbg1g0csyi9 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 96 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 22 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:05:17.830Z | false | 85 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:05:17.830Z | false | 1815 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 49 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 52 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 40 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 50 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 68 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 575 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T11:03:42.377Z | false | 39 | pass | pass |
| GET /api/v1/events/cmxab15nm005uigbgl7hs6xfl/briefing?language=et | 200 | 4 | — | false | 38 | pass | pass |
| GET /api/v1/events/cmxab15nm005uigbgl7hs6xfl/briefing?language=en | 200 | 4 | — | false | 35 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T11:03:00.000Z | false | 38 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T11:03:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 33 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 168 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 57 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 68 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:43:26.242Z | false | 39 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 141 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:03:38.993Z | false | 36 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:03:38.997Z | false | 63 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 58 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 36 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 16 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 10 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 31 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 19 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 145 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 92 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 93 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 98 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 85 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 94 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 91 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 100 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 236 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 70 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 63 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 50 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 181 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 16 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 37 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 35 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 37 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:05:31.955Z | — | 76 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:05:33.791Z | false | 63 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:05:33.827Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06 | 200 | — | 2026-12-05T11:05:34.372Z | false | 31 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06/url | 200 | — | 2026-12-05T11:05:34.372Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:05:34.372Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06/url | 200 | — | 2026-12-05T11:05:34.372Z | false | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/images | 200 | 1 | 2026-12-05T11:05:35.624Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/images/8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06/url | 200 | — | 2026-12-05T11:05:34.372Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/8bf5202a-1ea7-4d50-bb8b-28c5f4e0bb06 | 204 | — | — | — | 32 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:05:37.404Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/status | 200 | — | 2026-12-05T11:05:31.955Z | — | 14 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:05:31.955Z | false | 10 | pass | pass |
| PATCH /api/v1/me/devices/cmxab3l0y02kgigbg95t5ygqt | 200 | — | 2026-12-05T11:05:31.955Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/display-settings | 200 | 11 | — | — | 11 | pass | pass |
| PUT /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/display-settings | 200 | 11 | — | — | 69 | pass | pass |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/feed | 200 | 87 | 2026-12-05T11:05:38.699Z | false | 1108 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/events | 202 | — | — | — | 75 | pass | pass |
| POST /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:05:40.416Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/actions | 201 | — | 2026-12-05T11:05:41.021Z | — | 35 | pass | pass |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/actions | 200 | 1 | 2026-12-05T11:05:41.021Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/actions/cmxab3s0t02kmigbgrk0g9d2t/ack | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/devices/cmxab3l0y02kgigbg95t5ygqt/update?version=7.0.0&channel=stable | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:03:40.634Z | false | 21 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 54 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:03:40.634Z | — | 38 | pass | pass · Unchanged active state. |
| GET /api/v1/s/6XwoZns0u1FP | 302 | — | — | — | 61 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 73 | pass | pass |
| DELETE /api/v1/me/devices/cmxab3l0y02kgigbg95t5ygqt | 204 | — | — | — | 50 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 364 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 486 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 487 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
