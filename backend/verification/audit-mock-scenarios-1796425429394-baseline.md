# Isolated mock backend endpoint audit (mock-scenarios-1796425429394-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 60 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 13 | pass | pass |
| GET /health/ready | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 547 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| POST /api/v1/auth/login | 200 | — | — | — | 311 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:04:09.315Z | false | 16 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:04:04.916Z | false | 21 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:03:55.588Z | false | 15 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:03:55.588Z | false | 12 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 20 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:03:52.275Z | false | 14 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:03:55.588Z | false | 28 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:03:52.275Z | false | 33 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 322 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 340 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 75 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:03:55.588Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:04:21.160Z | — | 20 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:04:21.160Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:04:21.344Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9lc57k0001igkgmy6ja71i | 200 | — | 2026-12-04T23:04:21.344Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lc52g02frigukuoi33cmb | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 16 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9lc7er02ftigukkz4swoxy | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9lc7er02ftigukkz4swoxy | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 237 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:04:27.227Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:03:52.275Z | false | 18 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:04:28.429Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:04:28.429Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9lcaod02fxigukooy0bcp7 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:04:07.202Z | true | 71 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 17 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 8 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 11 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:04:05.860Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:04:05.214Z | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:04:05.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:04:05.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:04:05.214Z | false | 63 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:04:07.202Z | false | 46 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:03:55.588Z | false | 16 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:04:06.037Z | false | 10 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:04:06.037Z | false | 13 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:04:05.214Z | false | 9 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:04:05.214Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:03:55.588Z | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796425200/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:04:29.659Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:04:29.659Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:04:29.659Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lcbmi02g7igukx81825ks | 200 | — | 2026-12-04T23:04:29.659Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:04:30.928Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9lccls0003igkgqbfn126l/read | 200 | — | 2026-12-04T23:04:30.928Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:04:30.928Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:04:32.695Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lcdyu02g9igukjg31dn6p | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:04:33.904Z | — | 20 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:04:35.752Z | false | 42 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:04:36.355Z | false | 36 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/44a63bcc-989d-44cd-80fe-5fb05c703645 | 200 | 0 | 2026-12-04T23:04:36.347Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/221add2f-4fe0-4761-94d6-62915b870315 | 200 | — | 2026-12-04T23:04:35.752Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/44a63bcc-989d-44cd-80fe-5fb05c703645/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9lcewg02gaigukdld4v4z3/home | 200 | — | 2026-12-04T23:04:36.347Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9lcewg02gaigukdld4v4z3/home/actions | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9lcewg02gaigukdld4v4z3/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:04:41.791Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9lcewg02gaigukdld4v4z3/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9lcewg02gaigukdld4v4z3/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/44a63bcc-989d-44cd-80fe-5fb05c703645 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:04:44.818Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:04:44.818Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9lcnbl02gciguk2gvydk0y | 200 | 0 | 2026-12-04T23:04:44.818Z | false | 11 | pass | pass |
| PATCH /api/v1/households/cmx9lcnbl02gciguk2gvydk0y | 200 | — | 2026-12-04T23:04:44.818Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/space | 200 | — | 2026-12-04T23:04:44.818Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/invites | 202 | — | 2026-12-04T23:04:46.020Z | false | 17 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists | 201 | — | 2026-12-04T23:04:49.054Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists/cmx9lcqla02geigukqjek8yed | 200 | — | 2026-12-04T23:04:49.054Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists/cmx9lcqla02geigukqjek8yed/items | 201 | — | 2026-12-04T23:04:50.256Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists/cmx9lcqla02geigukqjek8yed/items/cmx9lcrio02ggigukxjaseb8r | 200 | — | 2026-12-04T23:04:50.256Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/notes | 201 | — | 2026-12-04T23:04:51.470Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/notes/cmx9lcsge02giigukeshkyfxt | 200 | — | 2026-12-04T23:04:51.470Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/reminders | 201 | — | 2026-12-04T23:04:52.686Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/reminders/cmx9lcte602gkiguks2hd0wcp | 200 | — | 2026-12-04T23:04:52.686Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:04:54.508Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/devices/cmx9lcusr02gligukycinvht7 | 200 | — | 2026-12-04T23:04:44.818Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx9lcusr02gligukycinvht7/household | 200 | — | 2026-12-04T23:04:52.686Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lcusr02gligukycinvht7/agenda | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9lcusr02gligukycinvht7/household/actions | 200 | — | — | false | 49 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/devices/cmx9lcusr02gligukycinvht7 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:04:58.143Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/7418f48c-c836-4a7b-a348-cc96fc9027e8 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:04:59.364Z | false | 64 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 30 | pass | pass |
| PATCH /api/v1/me/calendars/connections/2b8e2f57-afdd-4ce7-a384-17b93863e429 | 200 | — | 2026-12-04T23:04:59.364Z | false | 32 | pass | pass |
| POST /api/v1/me/calendars/connections/2b8e2f57-afdd-4ce7-a384-17b93863e429/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 15 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2b8e2f57-afdd-4ce7-a384-17b93863e429 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists/cmx9lcqla02geigukqjek8yed/items/cmx9lcrio02ggigukxjaseb8r | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/lists/cmx9lcqla02geigukqjek8yed | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/notes/cmx9lcsge02giigukeshkyfxt | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y/reminders/cmx9lcte602gkiguks2hd0wcp | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9lcnbl02gciguk2gvydk0y | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 115 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 99 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 97 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 98 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 223 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 31 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:05:10.394Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/0894fe90-82bb-4ebd-b776-513fbf16640d | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:05:12.218Z | false | 16 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:05:12.218Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9ld8gq02h1igukbfnq2tmi/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:04:07.130Z | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lc2y202fpiguk02ge6h5d | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-91c2c4152c01ba9a0d57 | 200 | 1 | 2026-12-04T23:05:07.376Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ld4q80004igkgu98lq4be | 200 | — | 2026-12-04T23:05:07.376Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ld4q80004igkgu98lq4be | 200 | — | 2026-12-04T23:05:07.376Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 23 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:04:06.349Z | false | 52 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:04:06.344Z | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 15 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:05:15.280Z | false | 17 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-04T23:05:15.291Z | false | 23 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lc2y202fpiguk02ge6h5d | 200 | 23 | 2026-12-04T23:05:15.322Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:05:15.883Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:04:07.163Z | false | 16 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:05:17.703Z | false | 26 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ldcp202i4igukve1vxqbj | 200 | — | 2026-12-04T23:05:17.703Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ldcp202i4igukve1vxqbj/results | 200 | 0 | 2026-12-04T23:05:17.703Z | false | 24 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/experiments/cmx9ldcp202i4igukve1vxqbj/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/experiments/cmx9ldcp202i4igukve1vxqbj/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:05:19.534Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/releases?version=0.0.0-audit.probe99c8b84fb5c56ed1 | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/releases/cmx9ldekc02ibigukc143hp5z/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/translations | 200 | 0 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/narration | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/coverage | 404 | — | — | — | 22 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/story-summary | 404 | — | — | — | 19 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 13 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 24 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 18 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:05:24.364Z | false | 18 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/feedback | 201 | — | 2026-12-04T23:05:25.596Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lc2y202fpiguk02ge6h5d&paired=true&online=true | 200 | 1 | 2026-12-04T23:05:26.199Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9ldbai02hziguk50kdqntu | 200 | — | 2026-12-04T23:05:26.199Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:05:26.824Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9ldjqg02iyigukbievigm8 | 200 | — | 2026-12-04T23:05:26.824Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ldbai02hziguk50kdqntu | 200 | 1 | 2026-12-04T23:05:26.824Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9ldjqg02iyigukbievigm8 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:05:28.642Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:05:28.642Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/broadcasts | 200 | 1 | 2026-12-04T23:05:28.642Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9ldl4y02j8iguklzfk60jj | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ld4qe0005igkglw6o0ts3 | 200 | — | 2026-12-04T23:05:29.863Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:05:29.863Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9ld4qe0005igkglw6o0ts3 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:05:25.596Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9ld4qj0007igkg0i78onm5 | 200 | — | 2026-12-04T23:05:07.388Z | false | 24 | pass | pass |
| GET /api/v1/me/devices/cmx9ldbai02hziguk50kdqntu/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9ldbai02hziguk50kdqntu/log-consents | 201 | — | 2026-12-04T23:05:31.665Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9ldbai02hziguk50kdqntu/log-requests | 202 | — | 2026-12-04T23:05:32.280Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9ldbai02hziguk50kdqntu/log-requests | 200 | 1 | 2026-12-04T23:05:32.280Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9ldbai02hziguk50kdqntu/log-requests | 200 | 1 | 2026-12-04T23:05:32.280Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx9ldbai02hziguk50kdqntu/log-requests/cmx9ldny002jsiguk2su1pqj2/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ldbai02hziguk50kdqntu/log-requests/cmx9ldny002jsiguk2su1pqj2 | 200 | 1 | 2026-12-04T23:05:32.280Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ldbai02hziguk50kdqntu/log-consents/cmx9ldngw02joiguku185ze2f | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 30 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 38 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 423 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:05:43.174Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/status | 200 | — | 2026-12-04T23:05:43.174Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:05:43.174Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9ldwcl02k1igukys9dq0lv | 200 | — | 2026-12-04T23:05:43.174Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/feed | 200 | 87 | 2026-12-04T23:05:45.644Z | false | 589 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/events | 202 | — | — | — | 55 | pass | pass |
| POST /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:05:46.841Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/actions | 201 | — | 2026-12-04T23:05:47.441Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/actions | 200 | 1 | 2026-12-04T23:05:47.441Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/actions/cmx9ldzn502k5igukk39awkyx/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9ldwcl02k1igukys9dq0lv/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:04:05.850Z | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:04:05.850Z | — | 13 | pass | pass · Unchanged active state. |
| GET /api/v1/s/Jb1_Ni9KgYKd | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ldwcl02k1igukys9dq0lv | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 313 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 319 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 326 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 472 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:04:07.202Z | false | 23 | pass | pass |
| GET /api/v1/events/cmx9lbsig005uiguk8c0xhosf/briefing?language=et | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/events/cmx9lbsig005uiguk8c0xhosf/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:03:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:03:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 30 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 71 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:43:55.588Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 80 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:04:05.096Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:04:05.102Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 387/387. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
