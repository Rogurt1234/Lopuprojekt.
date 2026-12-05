# Real backend endpoint audit (finalisation-part3-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 46 | — | — | 248 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 46 | — | — | 245 | pass | pass |
| GET /health/ready | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 440 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 359 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 1150 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 10 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 8 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 8 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T09:20:05.497Z | false | 28 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T09:20:24.738Z | false | 96 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 34 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 38 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 49 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T09:20:24.976Z | false | 166 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T09:05:00.000Z | false | 31 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T09:17:00.000Z | false | 56 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 24 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 17 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 72 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 66 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T08:54:40.000Z | false | 92 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 229 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T09:20:25.865Z | false | 367 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 550 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 21 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 22 | — | false | 227 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 56 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 10 | — | false | 108 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T09:20:27.306Z | false | 141 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 47 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/lines/gtfs%3A0007a91596694e5a652d89b83fddb4c5/shape | 200 | 7 | — | false | 24 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T09:20:27.485Z | false | 17 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T09:20:27.497Z | false | 12 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T09:20:27.509Z | false | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 16 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 23 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T09:17:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmxa7c5qh002nig3obfzsq7jq | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T09:20:29.890Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T09:20:29.890Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T09:20:29.943Z | false | 13 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa7cid30001igx88e3qi0mh | 200 | — | 2026-12-05T09:20:29.943Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa7cibm005aig3olcgk5o73 | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa7cknn005fig3os747loj0 | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa7cknn005fig3os747loj0 | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 30 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 251 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T09:20:36.542Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T09:00:00.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T09:20:37.753Z | — | 9 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T09:20:37.753Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa7coe1005kig3o2h4z360l | 204 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T09:20:35.040Z | — | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T09:20:35.040Z | false | 13 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 11 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 4 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T09:17:00.000Z | false | 51 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 18 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-05T05:49:35.412Z | false | 78 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 48 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 135 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 16 | 2026-12-04T22:26:01.000Z | false | 162 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 89 | 2026-12-05T00:00:00.000Z | false | 98 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 238 | 2026-12-05T08:53:01.000Z | false | 308 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T08:55:00.000Z | false | 84 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T08:45:00.000Z | false | 59 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 219 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T09:15:00.000Z | true | 389 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T09:15:00.000Z | true | 424 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 2 | 2026-12-05T09:05:00.000Z | false | 84 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 480 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T09:20:00.000Z | false | 187 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T11:15:00.000Z | false | 166 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 204 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 17 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-04 | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T09:13:01.588Z | false | 22 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-04T16:43:02.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T09:18:00.521Z | true | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T09:00:00.000Z | true | 32 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-05T05:28:55.000Z | false | 106 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T09:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796462400/0/0/0.png | 200 | — | — | — | 173 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T09:20:42.209Z | — | 11 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T09:20:42.209Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T09:20:42.209Z | — | 8 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa7crtt005vig3o985ear7y | 200 | — | 2026-12-05T09:20:42.209Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T09:20:43.447Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmxa7css70003igx8jfzuvn6z/read | 200 | — | 2026-12-05T09:20:43.447Z | — | 8 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T09:20:43.447Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 9899 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T09:20:45.231Z | — | 9 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa7cu5q005zig3oo17j3l1p | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:20:46.442Z | — | 18 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T09:20:48.259Z | false | 28 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T09:20:48.861Z | false | 25 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5731f344-feb5-441a-93f2-3995e6804ee3 | 200 | 0 | 2026-12-05T09:20:48.856Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ba0f1f4a-85b6-4160-9f89-be6b31775fef | 200 | — | 2026-12-05T09:20:48.259Z | false | 7 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5731f344-feb5-441a-93f2-3995e6804ee3/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa7cv3d0060ig3ongab3vvy/home | 200 | — | 2026-12-05T09:20:48.856Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmxa7cv3d0060ig3ongab3vvy/home/actions | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa7cv3d0060ig3ongab3vvy/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T09:20:54.296Z | false | 10 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa7cv3d0060ig3ongab3vvy/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa7cv3d0060ig3ongab3vvy/home-commands/audit-missing/result | 404 | — | — | — | 36 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5731f344-feb5-441a-93f2-3995e6804ee3 | 204 | — | — | — | 38 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 101 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T09:20:57.489Z | false | 160 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T09:20:57.489Z | false | 19 | pass | pass |
| GET /api/v1/households/cmxa7d3m90065ig3oz5oojgnz | 200 | 0 | 2026-12-05T09:20:57.489Z | false | 113 | pass | pass |
| PATCH /api/v1/households/cmxa7d3m90065ig3oz5oojgnz | 200 | — | 2026-12-05T09:20:57.489Z | false | 289 | pass | pass |
| GET /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/space | 200 | — | 2026-12-05T09:20:57.489Z | false | 129 | pass | pass |
| GET /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/invites | 200 | 0 | — | false | 41 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/invites | 503 | — | — | — | 68 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/invites/missing | 204 | — | — | — | 50 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 25 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/transfer | 400 | — | — | — | 1054 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/members/missing | 404 | — | — | — | 406 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists | 201 | — | 2026-12-05T09:21:02.178Z | false | 58 | pass | pass |
| PATCH /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists/cmxa7d78i006mig3omjably1d | 200 | — | 2026-12-05T09:21:02.178Z | false | 51 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists/cmxa7d78i006mig3omjably1d/items | 201 | — | 2026-12-05T09:21:03.394Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists/cmxa7d78i006mig3omjably1d/items/cmxa7d869006oig3o5x0b5rwv | 200 | — | 2026-12-05T09:21:03.394Z | false | 49 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/notes | 201 | — | 2026-12-05T09:21:04.623Z | false | 54 | pass | pass |
| PATCH /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/notes/cmxa7d94e006qig3o5ms5k1sq | 200 | — | 2026-12-05T09:21:04.623Z | false | 76 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/reminders | 201 | — | 2026-12-05T09:21:05.828Z | false | 73 | pass | pass |
| PATCH /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/reminders/cmxa7da1w006tig3ojtlhdpws | 200 | — | 2026-12-05T09:21:05.828Z | false | 45 | pass | pass |
| POST /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/notices/missing/read | 404 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:21:07.635Z | — | 28 | pass | pass |
| PUT /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/devices/cmxa7dbg3006uig3ocdjlkud3 | 200 | — | 2026-12-05T09:20:57.489Z | false | 45 | pass | pass |
| GET /api/v1/devices/cmxa7dbg3006uig3ocdjlkud3/household | 200 | — | 2026-12-05T09:21:05.828Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmxa7dbg3006uig3ocdjlkud3/agenda | 200 | 0 | — | false | 41 | pass | pass |
| POST /api/v1/devices/cmxa7dbg3006uig3ocdjlkud3/household/actions | 200 | — | — | false | 62 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/devices/cmxa7dbg3006uig3ocdjlkud3 | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T09:21:11.300Z | false | 45 | pass | pass |
| DELETE /api/v1/me/parcels/3785d19f-dc21-43f3-ae23-e3fe584bce80 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T09:21:12.637Z | false | 452 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 268 | pass | pass |
| PATCH /api/v1/me/calendars/connections/fd48b00a-70ec-4dc1-88cb-03700aec1e28 | 200 | — | 2026-12-05T09:21:12.637Z | false | 37 | pass | pass |
| POST /api/v1/me/calendars/connections/fd48b00a-70ec-4dc1-88cb-03700aec1e28/events | 503 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 8 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 8 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 16 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fd48b00a-70ec-4dc1-88cb-03700aec1e28 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists/cmxa7d78i006mig3omjably1d/items/cmxa7d869006oig3o5x0b5rwv | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/lists/cmxa7d78i006mig3omjably1d | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/notes/cmxa7d94e006qig3o5ms5k1sq | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz/reminders/cmxa7da1w006tig3ojtlhdpws | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa7d3m90065ig3oz5oojgnz | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 55 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 101 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T09:05:00.849Z | false | 1823 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | true | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 15 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 56 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T09:21:25.180Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/29f01c22-4825-4335-ac82-4daa26588419 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T09:21:26.996Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T09:21:26.996Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa7dqdw007fig3osna4jxry/label | 200 | — | — | false | 12 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa7ccvv004qig3o2n92jpg6 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-aff0e42f71df44db6718 | 200 | 1 | 2026-12-05T09:21:22.150Z | false | 9 | pass | pass |
| PATCH /api/v1/admin/users/cmxa7dmna0004igx8vk9sc9gq | 200 | — | 2026-12-05T09:21:22.150Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmxa7dmna0004igx8vk9sc9gq | 200 | — | 2026-12-05T09:21:22.150Z | false | 15 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 70 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T09:20:41.726Z | false | 728 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 10 | 2026-12-05T09:20:06.310Z | false | 11 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T09:21:25.031Z | false | 27 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T09:21:30.251Z | false | 11 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 11 | 2026-12-05T09:21:30.255Z | false | 24 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa7ccvv004qig3o2n92jpg6 | 200 | 24 | 2026-12-05T09:21:30.283Z | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:21:30.850Z | — | 10 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T09:21:32.687Z | false | 17 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa7dury008lig3ouqmxbga1 | 200 | — | 2026-12-05T09:21:32.687Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments/cmxa7dury008lig3ouqmxbga1/results | 200 | 0 | 2026-12-05T09:21:32.687Z | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/experiments/cmxa7dury008lig3ouqmxbga1/events | 202 | — | — | false | 8 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/experiments/cmxa7dury008lig3ouqmxbga1/events | 202 | — | — | false | 11 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T09:21:34.525Z | false | 14 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/releases?version=0.0.0-audit.probec4879b981a448965 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/releases/cmxa7dwnc008tig3o2ujg9o76/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmxa6z3kp00gligx87il1yy73/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/translations | 200 | 1 | — | false | 17 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing/audio?lang=et | 200 | — | — | false | 84 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 69 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/narration | 200 | — | — | false | 66 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmxa6z7ne00h2igx80ln624o9/coverage | 200 | 2 | 2026-12-05T09:05:00.000Z | false | 23 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/coverage | 200 | 2 | 2026-12-05T09:05:00.000Z | false | 20 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9w9gww00ekighorvfkitx6/summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 29 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/story-summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 24 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T09:20:07.129Z | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T08:32:20.481Z | false | 17 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T08:32:20.506Z | false | 19 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T09:21:39.365Z | false | 11 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/analytics-settings | 200 | — | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/feedback | 201 | — | 2026-12-05T09:21:40.568Z | false | 11 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/heartbeat | 200 | 0 | — | — | 10 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa7ccvv004qig3o2n92jpg6&paired=true&online=true | 200 | 1 | 2026-12-05T09:21:41.166Z | false | 10 | pass | pass |
| GET /api/v1/admin/devices/cmxa7dtcy008gig3o7md1g0i6 | 200 | — | 2026-12-05T09:21:41.166Z | false | 11 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T09:21:41.782Z | false | 12 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa7e1sm009hig3oxngp3ak2 | 200 | — | 2026-12-05T09:21:41.782Z | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa7dtcy008gig3o7md1g0i6 | 200 | 1 | 2026-12-05T09:21:41.782Z | false | 7 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa7e1sm009hig3oxngp3ak2 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T09:21:43.605Z | false | 13 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T09:21:43.605Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/broadcasts | 200 | 1 | 2026-12-05T09:21:43.605Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa7e379009rig3ozhzzgfv0 | 204 | — | — | — | 11 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa7dmnc0005igx8qy4r6sgd | 200 | — | 2026-12-05T09:21:44.817Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T09:21:44.817Z | false | 11 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa7dmnc0005igx8qy4r6sgd | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T09:21:40.568Z | false | 9 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa7dmnd0007igx8j4f5kx5y | 200 | — | 2026-12-05T09:21:22.154Z | false | 11 | pass | pass |
| GET /api/v1/me/devices/cmxa7dtcy008gig3o7md1g0i6/log-consents | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/devices/cmxa7dtcy008gig3o7md1g0i6/log-consents | 201 | — | 2026-12-05T09:21:46.643Z | false | 10 | pass | pass |
| POST /api/v1/admin/devices/cmxa7dtcy008gig3o7md1g0i6/log-requests | 202 | — | 2026-12-05T09:21:47.257Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmxa7dtcy008gig3o7md1g0i6/log-requests | 200 | 1 | 2026-12-05T09:21:47.257Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/log-requests | 200 | 1 | 2026-12-05T09:21:47.257Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa7dtcy008gig3o7md1g0i6/log-requests/cmxa7e60p00adig3oilpz4is2/result | 200 | — | — | false | 11 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa7dtcy008gig3o7md1g0i6/log-requests/cmxa7e60p00adig3oilpz4is2 | 200 | 1 | 2026-12-05T09:21:47.257Z | false | 8 | pass | pass |
| DELETE /api/v1/me/devices/cmxa7dtcy008gig3o7md1g0i6/log-consents/cmxa7e5jm00a9ig3o2bbhvqh7 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 13 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T09:21:50.302Z | false | 31 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 5 | 2026-12-05T09:21:50.302Z | false | 129 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 17 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 40 | — | false | 25 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 290 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T09:05:00.000Z | false | 131 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=et | 200 | 5 | — | false | 57 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=en | 200 | 5 | — | false | 51 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 216 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 187 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 222 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 302 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 935 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1182 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1041 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 460 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 34 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 323 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T09:44:44.812Z | false | 100 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:58:30.530Z | false | 103 | pass | pass · Replay strictly after Last-Event-ID 6395 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 52 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 71 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 15 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 30 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 202 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 31 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 32 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 94 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 91 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:22:07.205Z | — | 10 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T09:22:09.031Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T09:22:09.039Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/37b6ccb6-a93d-4f18-98e4-75062a302e3b | 200 | — | 2026-12-05T09:22:09.628Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/37b6ccb6-a93d-4f18-98e4-75062a302e3b/url | 200 | — | 2026-12-05T09:22:09.628Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=37b6ccb6-a93d-4f18-98e4-75062a302e3b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=37b6ccb6-a93d-4f18-98e4-75062a302e3b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T09:22:09.628Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/37b6ccb6-a93d-4f18-98e4-75062a302e3b/url | 200 | — | 2026-12-05T09:22:09.628Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=37b6ccb6-a93d-4f18-98e4-75062a302e3b&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/images | 200 | 1 | 2026-12-05T09:22:10.864Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa7eles00biig3on4ls2dv2/images/37b6ccb6-a93d-4f18-98e4-75062a302e3b/url | 200 | — | 2026-12-05T09:22:09.628Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/37b6ccb6-a93d-4f18-98e4-75062a302e3b | 204 | — | — | — | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T09:22:12.653Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/status | 200 | — | 2026-12-05T09:22:07.205Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T09:22:07.205Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmxa7eles00biig3on4ls2dv2 | 200 | — | 2026-12-05T09:22:07.205Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmxa7eles00biig3on4ls2dv2/display-settings | 200 | 11 | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/feed | 200 | 80 | 2026-12-05T09:22:13.883Z | false | 927 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa7eles00biig3on4ls2dv2/events | 202 | — | — | — | 42 | pass | pass |
| POST /api/v1/devices/cmxa7eles00biig3on4ls2dv2/heartbeat | 200 | 0 | — | — | 9 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T09:22:15.420Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa7eles00biig3on4ls2dv2/actions | 201 | — | 2026-12-05T09:22:16.025Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/actions | 200 | 1 | 2026-12-05T09:22:16.025Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa7eles00biig3on4ls2dv2/actions/cmxa7es7s00cfig3oexb26clg/ack | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/devices/cmxa7eles00biig3on4ls2dv2/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 6 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 6 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/BpaRaDLU3TMa | 302 | — | — | — | 16 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 57 | pass | pass |
| DELETE /api/v1/me/devices/cmxa7eles00biig3on4ls2dv2 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 327 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 343 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |

Passed 438/438. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
