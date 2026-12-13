# Real backend endpoint audit (finalisation-part1-fourth)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 227 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 174 | pass | pass |
| GET /health/ready | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 338 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 299 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | true | 2502 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T06:04:06.350Z | false | 22 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T06:04:23.337Z | false | 91 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T06:04:23.415Z | false | 35 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T05:45:00.000Z | true | 23 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T05:45:00.000Z | true | 36 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 11 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T05:28:55.000Z | false | 89 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 210 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T06:04:24.005Z | false | 335 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 352 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 232 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 22 | — | false | 131 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 47 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:04:25.197Z | false | 12 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T06:04:25.206Z | false | 10 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T06:04:25.216Z | false | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 12 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 20 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T05:45:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9zsilj002ligywzk0hr4cl | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T06:04:27.633Z | — | 9 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T06:04:27.633Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T06:04:27.680Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa0cejk0001ig14prpbnskq | 200 | — | 2026-12-05T06:04:27.680Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa0cei8002xigm43t5178d3 | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 20 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa0cgud0031igm4hxt0yhop | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa0cgud0031igm4hxt0yhop | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 226 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T06:04:33.696Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T05:40:00.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T06:04:34.901Z | — | 8 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T06:04:34.901Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa0ck450035igm4lua444ih | 204 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T06:04:35.027Z | — | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T06:04:35.027Z | false | 13 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 11 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T05:45:00.000Z | false | 48 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-05T03:36:38.309Z | false | 944 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 1706 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1008 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T22:26:01.000Z | false | 166 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 63 | 2026-12-05T00:00:00.000Z | false | 1204 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 223 | 2026-12-05T05:05:25.000Z | false | 2616 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T04:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T04:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 155 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T06:00:00.000Z | true | 305 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T06:00:00.000Z | true | 673 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T05:28:55.000Z | false | 74 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 640 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T05:50:00.000Z | false | 130 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:00:00.000Z | false | 194 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T08:00:00.000Z | false | 170 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 189 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 350 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T02:58:36.708Z | false | 2229 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T06:00:00.000Z | true | 32 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-05T05:28:55.000Z | false | 152 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796450400/0/0/0.png | 200 | — | — | — | 197 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:04:49.013Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T06:04:49.013Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T06:04:49.013Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa0cv05003migm4vvq7e47x | 200 | — | 2026-12-05T06:04:49.013Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T06:04:50.317Z | false | 14 | pass | pass |
| POST /api/v1/me/notifications/cmxa0cw0c0003ig14sh8phc27/read | 200 | — | 2026-12-05T06:04:50.317Z | — | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:04:50.317Z | false | 29 | pass | pass · Replay strictly after Last-Event-ID 9679 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:04:52.065Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa0cxcw003pigm4fnja27x6 | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:04:53.269Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T06:04:55.122Z | false | 48 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T06:04:55.705Z | false | 19 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/b5b318fc-5d4e-48df-a2e2-9e80bd29e566 | 200 | 0 | 2026-12-05T06:04:55.700Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/a42e1410-2211-42ef-887b-3575596cb1b4 | 200 | — | 2026-12-05T06:04:55.122Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/b5b318fc-5d4e-48df-a2e2-9e80bd29e566/switch | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa0cyad003qigm4ta3kob12/home | 200 | — | 2026-12-05T06:04:55.700Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmxa0cyad003qigm4ta3kob12/home/actions | 409 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa0cyad003qigm4ta3kob12/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T06:05:01.140Z | false | 9 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa0cyad003qigm4ta3kob12/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa0cyad003qigm4ta3kob12/home-commands/audit-missing/result | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/b5b318fc-5d4e-48df-a2e2-9e80bd29e566 | 204 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T06:05:04.176Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T06:05:04.176Z | false | 7 | pass | pass |
| GET /api/v1/households/cmxa0d6pc004eigm40sm901fo | 200 | 0 | 2026-12-05T06:05:04.176Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmxa0d6pc004eigm40sm901fo | 200 | — | 2026-12-05T06:05:04.176Z | false | 19 | pass | pass |
| GET /api/v1/households/cmxa0d6pc004eigm40sm901fo/space | 200 | — | 2026-12-05T06:05:04.176Z | false | 36 | pass | pass |
| GET /api/v1/households/cmxa0d6pc004eigm40sm901fo/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists | 201 | — | 2026-12-05T06:05:08.404Z | false | 22 | pass | pass |
| PATCH /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists/cmxa0d9yr004higm46t4ypbia | 200 | — | 2026-12-05T06:05:08.404Z | false | 34 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists/cmxa0d9yr004higm46t4ypbia/items | 201 | — | 2026-12-05T06:05:09.608Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists/cmxa0d9yr004higm46t4ypbia/items/cmxa0daw7004jigm46eboyrfn | 200 | — | 2026-12-05T06:05:09.608Z | false | 23 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/notes | 201 | — | 2026-12-05T06:05:10.816Z | false | 20 | pass | pass |
| PATCH /api/v1/households/cmxa0d6pc004eigm40sm901fo/notes/cmxa0dbts004migm407ec3e67 | 200 | — | 2026-12-05T06:05:10.816Z | false | 22 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/reminders | 201 | — | 2026-12-05T06:05:12.049Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmxa0d6pc004eigm40sm901fo/reminders/cmxa0dcs1004oigm4t2g0kl7j | 200 | — | 2026-12-05T06:05:12.049Z | false | 21 | pass | pass |
| POST /api/v1/households/cmxa0d6pc004eigm40sm901fo/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:05:13.853Z | — | 10 | pass | pass |
| PUT /api/v1/households/cmxa0d6pc004eigm40sm901fo/devices/cmxa0de65004pigm4sifr74wb | 200 | — | 2026-12-05T06:05:04.176Z | false | 24 | pass | pass |
| GET /api/v1/devices/cmxa0de65004pigm4sifr74wb/household | 200 | — | 2026-12-05T06:05:12.049Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxa0de65004pigm4sifr74wb/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa0de65004pigm4sifr74wb/household/actions | 200 | — | — | false | 45 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/devices/cmxa0de65004pigm4sifr74wb | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T06:05:17.507Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/fca66806-6b4b-4485-ab1c-96773e9fe0ae | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T06:05:18.781Z | false | 250 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 233 | pass | pass |
| PATCH /api/v1/me/calendars/connections/5d1ecacd-514a-4840-9ec8-d9eab8d3bf35 | 200 | — | 2026-12-05T06:05:18.781Z | false | 39 | pass | pass |
| POST /api/v1/me/calendars/connections/5d1ecacd-514a-4840-9ec8-d9eab8d3bf35/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 8 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/5d1ecacd-514a-4840-9ec8-d9eab8d3bf35 | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists/cmxa0d9yr004higm46t4ypbia/items/cmxa0daw7004jigm46eboyrfn | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/lists/cmxa0d9yr004higm46t4ypbia | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/notes/cmxa0dbts004migm407ec3e67 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo/reminders/cmxa0dcs1004oigm4t2g0kl7j | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/households/cmxa0d6pc004eigm40sm901fo | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 77 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 54 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 54 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 98 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T06:05:00.208Z | false | 1287 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 21 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 10 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 54 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 27 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 8 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T06:05:30.722Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/c468d059-c191-46a2-8b4e-7ec8e6d71e05 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T06:05:32.529Z | false | 33 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T06:05:32.529Z | false | 9 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa0dskw005aigm4cjxyp1i4/label | 200 | — | — | false | 15 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa0c8oz001gigm4jm0y1kij | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-3bd97227752f9ea0679f | 200 | 1 | 2026-12-05T06:05:27.699Z | false | 49 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0douq0004ig143n8470sq | 200 | — | 2026-12-05T06:05:27.699Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0douq0004ig143n8470sq | 200 | — | 2026-12-05T06:05:27.699Z | false | 13 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 79 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T06:04:48.532Z | false | 818 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 15 | 2026-12-05T06:04:06.398Z | false | 10 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T06:05:35.028Z | false | 29 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T06:05:35.877Z | false | 13 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 3 | 2026-12-05T06:05:35.882Z | false | 10 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa0c8oz001gigm4jm0y1kij | 200 | 24 | 2026-12-05T06:05:35.900Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:05:36.475Z | — | 11 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T06:05:38.307Z | false | 16 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa0dx1e006eigm4mxa6lbuf | 200 | — | 2026-12-05T06:05:38.307Z | false | 12 | pass | pass |
| GET /api/v1/admin/experiments/cmxa0dx1e006eigm4mxa6lbuf/results | 200 | 0 | 2026-12-05T06:05:38.307Z | false | 13 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/experiments/cmxa0dx1e006eigm4mxa6lbuf/events | 202 | — | — | false | 10 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/experiments/cmxa0dx1e006eigm4mxa6lbuf/events | 202 | — | — | false | 10 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T06:05:40.154Z | false | 15 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/releases?version=0.0.0-audit.probe98562c9c54fd0dc5 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/releases/cmxa0dyws006migm44s8cxnlq/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9zsilj002ligywzk0hr4cl/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/translations | 200 | 1 | — | false | 18 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9uu14p00e5ig2s7pq2bppu/briefing/audio?lang=et | 200 | — | — | false | 76 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 64 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/narration | 200 | — | — | false | 90 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9ze176001eigycicvgbrux/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 22 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 23 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 41 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T05:48:54.281Z | false | 14 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T05:40:51.049Z | false | 15 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T05:40:51.090Z | false | 17 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T06:05:44.958Z | false | 11 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/analytics/events | 202 | — | — | false | 8 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/feedback | 201 | — | 2026-12-05T06:05:46.175Z | false | 13 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/heartbeat | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa0c8oz001gigm4jm0y1kij&paired=true&online=true | 200 | 1 | 2026-12-05T06:05:46.783Z | false | 10 | pass | pass |
| GET /api/v1/admin/devices/cmxa0dvmi0069igm4l6dc5wus | 200 | — | 2026-12-05T06:05:46.783Z | false | 11 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T06:05:47.391Z | false | 17 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa0e41r007aigm4cctrcypm | 200 | — | 2026-12-05T06:05:47.391Z | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa0dvmi0069igm4l6dc5wus | 200 | 1 | 2026-12-05T06:05:47.391Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa0e41r007aigm4cctrcypm | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T06:05:49.204Z | false | 15 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T06:05:49.204Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/broadcasts | 200 | 1 | 2026-12-05T06:05:49.204Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa0e5g4007kigm491754ppr | 204 | — | — | — | 10 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa0dous0005ig14tj6grcel | 200 | — | 2026-12-05T06:05:50.412Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T06:05:50.412Z | false | 6 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa0dous0005ig14tj6grcel | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T06:05:46.175Z | false | 8 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa0douu0007ig14zhpj37ae | 200 | — | 2026-12-05T06:05:27.702Z | false | 11 | pass | pass |
| GET /api/v1/me/devices/cmxa0dvmi0069igm4l6dc5wus/log-consents | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/devices/cmxa0dvmi0069igm4l6dc5wus/log-consents | 201 | — | 2026-12-05T06:05:52.228Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmxa0dvmi0069igm4l6dc5wus/log-requests | 202 | — | 2026-12-05T06:05:52.832Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmxa0dvmi0069igm4l6dc5wus/log-requests | 200 | 1 | 2026-12-05T06:05:52.832Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/log-requests | 200 | 1 | 2026-12-05T06:05:52.832Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0dvmi0069igm4l6dc5wus/log-requests/cmxa0e88v0085igm4zcjmacgl/result | 200 | — | — | false | 13 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa0dvmi0069igm4l6dc5wus/log-requests/cmxa0e88v0085igm4zcjmacgl | 200 | 1 | 2026-12-05T06:05:52.832Z | false | 10 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0dvmi0069igm4l6dc5wus/log-consents/cmxa0e7s30081igm4fcft6f73 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T06:05:55.875Z | false | 53 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 5 | 2026-12-05T06:05:55.875Z | false | 334 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 28 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 38 | — | false | 28 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 42 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 61 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 26 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 112 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 53 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 90 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 388 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 22 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 9 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:06:07.375Z | — | 11 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T06:06:09.234Z | false | 30 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T06:06:09.246Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/625e3ce4-42ed-4b9e-9eae-8a668748c9d7 | 200 | — | 2026-12-05T06:06:09.844Z | false | 32 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/625e3ce4-42ed-4b9e-9eae-8a668748c9d7/url | 200 | — | 2026-12-05T06:06:09.844Z | false | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=625e3ce4-42ed-4b9e-9eae-8a668748c9d7&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=625e3ce4-42ed-4b9e-9eae-8a668748c9d7&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T06:06:09.844Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/625e3ce4-42ed-4b9e-9eae-8a668748c9d7/url | 200 | — | 2026-12-05T06:06:09.844Z | false | 42 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=625e3ce4-42ed-4b9e-9eae-8a668748c9d7&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/images | 200 | 1 | 2026-12-05T06:06:11.086Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa0ejgu0096igm47p9634z7/images/625e3ce4-42ed-4b9e-9eae-8a668748c9d7/url | 200 | — | 2026-12-05T06:06:09.844Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/625e3ce4-42ed-4b9e-9eae-8a668748c9d7 | 204 | — | — | — | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:06:12.851Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/status | 200 | — | 2026-12-05T06:06:07.375Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T06:06:07.375Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmxa0ejgu0096igm47p9634z7 | 200 | — | 2026-12-05T06:06:07.375Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmxa0ejgu0096igm47p9634z7/display-settings | 200 | 11 | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/feed | 200 | 80 | 2026-12-05T06:06:14.079Z | true | 1039 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa0ejgu0096igm47p9634z7/events | 202 | — | — | — | 56 | pass | pass |
| POST /api/v1/devices/cmxa0ejgu0096igm47p9634z7/heartbeat | 200 | 0 | — | — | 9 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T06:06:15.714Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0ejgu0096igm47p9634z7/actions | 201 | — | 2026-12-05T06:06:16.317Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/actions | 200 | 1 | 2026-12-05T06:06:16.317Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmxa0ejgu0096igm47p9634z7/actions/cmxa0eqd900a9igm4j56z4uot/ack | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/devices/cmxa0ejgu0096igm47p9634z7/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 6 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 6 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/e-0XtaqNArba | 302 | — | — | — | 15 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 47 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0ejgu0096igm47p9634z7 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 313 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 314 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T05:00:00.000Z | false | 489 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/events | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/events/missing/briefing?language=et | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/events/missing/briefing?language=en | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=1D | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=5D | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=1M | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=6M | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/heatmap?universe=baltic | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/heatmap?universe=us | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/heatmap?universe=eu | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/movers?universe=us | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/news | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL/profile | 401 | — | — | — | 13 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 401 | 0 | — | false | 5 | FAIL | FAIL · Expected SSE response |
| GET /api/v1/stream?symbols=AAPL,MSFT | 401 | 0 | — | false | 3 | FAIL | FAIL · Expected SSE response |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |

Passed 403/422. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
