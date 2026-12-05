# Real backend endpoint audit (frontend-final-last-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 53 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 13 | — | — | 19 | pass | pass |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2538 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T04:08:57.361Z | false | 24 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T04:09:06.839Z | false | 150 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T04:09:06.978Z | false | 46 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T03:40:34.000Z | true | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:42:11.000Z | true | 11 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 41 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 66 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T03:40:34.000Z | false | 37 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 49 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T04:09:07.365Z | false | 111 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 371 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 18 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 13 | — | false | 127 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 110 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 385 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T04:09:09.384Z | false | 15 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T04:09:09.400Z | false | 14 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T04:09:09.416Z | false | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 14 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:42:11.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9vgtqs001dig8wkesfnfjb | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T04:09:11.806Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T04:09:11.806Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T04:09:11.856Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9w869c0001igv0se87yx85 | 200 | — | 2026-12-05T04:09:11.856Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9w867x0020ig3w5r2x61ik | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9w88k40022ig3wfpkwtk49 | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9w88k40022ig3wfpkwtk49 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 160 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T04:09:17.874Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:40:34.000Z | false | 27 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T04:09:19.074Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T04:09:19.074Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9w8btu0026ig3wjmzci8zi | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 4 | 2026-12-05T03:50:10.697Z | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 4 | 2026-12-05T03:50:10.697Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 16 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 36 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T03:42:11.000Z | false | 62 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-05T02:36:30.262Z | false | 852 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 1717 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2416 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-04T22:26:01.000Z | false | 113 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 30 | 2026-12-05T00:00:00.000Z | false | 956 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-05T03:24:24.000Z | false | 2590 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T02:55:00.000Z | false | 107 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T02:45:00.000Z | false | 70 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 55 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 3 | 2026-12-05T04:00:00.000Z | true | 657 | pass | pass |
| GET /api/v1/countries/EE | 200 | 5 | 2026-12-05T04:00:00.000Z | true | 331 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-05T00:43:18.000Z | false | 77 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 16 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 491 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T04:00:00.000Z | false | 184 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T04:00:00.000Z | false | 184 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T06:00:00.000Z | false | 188 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 302 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 238 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T02:58:36.708Z | true | 2411 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T04:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T04:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796443200/0/0/0.png | 200 | — | — | — | 183 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T04:09:34.222Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T04:09:34.222Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T04:09:34.222Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9w8nim002gig3wkc34rvpq | 200 | — | 2026-12-05T04:09:34.222Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T04:09:35.492Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmx9w8ohv0003igv0xrsfn0xr/read | 200 | — | 2026-12-05T04:09:35.492Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T04:09:35.492Z | false | 26 | pass | pass · Replay strictly after Last-Event-ID 146 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T04:09:37.235Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9w8pub002iig3wf7vsg1yw | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T04:09:38.452Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T04:09:40.299Z | false | 42 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T04:09:40.906Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/8f145f6d-acb7-4e28-9b72-43a6bf986992 | 200 | 0 | 2026-12-05T04:09:40.898Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/c45be57e-5d36-4291-a8a0-4843c18ae780 | 200 | — | 2026-12-05T04:09:40.299Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/8f145f6d-acb7-4e28-9b72-43a6bf986992/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9w8qs3002jig3wrfkrzf2s/home | 200 | — | 2026-12-05T04:09:40.898Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9w8qs3002jig3wrfkrzf2s/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9w8qs3002jig3wrfkrzf2s/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T04:09:46.342Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9w8qs3002jig3wrfkrzf2s/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9w8qs3002jig3wrfkrzf2s/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/8f145f6d-acb7-4e28-9b72-43a6bf986992 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T04:09:49.368Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T04:09:49.368Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9w8z7c002lig3wy993ynb5 | 200 | 0 | 2026-12-05T04:09:49.368Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9w8z7c002lig3wy993ynb5 | 200 | — | 2026-12-05T04:09:49.368Z | false | 25 | pass | pass |
| GET /api/v1/households/cmx9w8z7c002lig3wy993ynb5/space | 200 | — | 2026-12-05T04:09:49.368Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9w8z7c002lig3wy993ynb5/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/invites | 503 | — | — | — | 23 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists | 201 | — | 2026-12-05T04:09:53.603Z | false | 78 | pass | pass |
| PATCH /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists/cmx9w92gz002nig3w8twawk6w | 200 | — | 2026-12-05T04:09:53.603Z | false | 77 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists/cmx9w92gz002nig3w8twawk6w/items | 201 | — | 2026-12-05T04:09:54.812Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists/cmx9w92gz002nig3w8twawk6w/items/cmx9w93ej002pig3wgdcqw99z | 200 | — | 2026-12-05T04:09:54.812Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/notes | 201 | — | 2026-12-05T04:09:56.028Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9w8z7c002lig3wy993ynb5/notes/cmx9w94cc002rig3wcymhobt2 | 200 | — | 2026-12-05T04:09:56.028Z | false | 23 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/reminders | 201 | — | 2026-12-05T04:09:57.258Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9w8z7c002lig3wy993ynb5/reminders/cmx9w95ah002tig3w8a3k72s6 | 200 | — | 2026-12-05T04:09:57.258Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9w8z7c002lig3wy993ynb5/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T04:09:59.076Z | — | 27 | pass | pass |
| PUT /api/v1/households/cmx9w8z7c002lig3wy993ynb5/devices/cmx9w96oz002uig3w90wefhju | 200 | — | 2026-12-05T04:09:49.368Z | false | 46 | pass | pass |
| GET /api/v1/devices/cmx9w96oz002uig3w90wefhju/household | 200 | — | 2026-12-05T04:09:57.258Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9w96oz002uig3w90wefhju/agenda | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9w96oz002uig3w90wefhju/household/actions | 200 | — | — | false | 48 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/devices/cmx9w96oz002uig3w90wefhju | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T04:10:02.708Z | false | 39 | pass | pass |
| DELETE /api/v1/me/parcels/d7dce12f-4860-4c89-8827-22ba9da698f5 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T04:10:03.946Z | false | 357 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 359 | pass | pass |
| PATCH /api/v1/me/calendars/connections/8375dc13-924d-463c-99a4-89b2aadf4a9c | 200 | — | 2026-12-05T04:10:03.946Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/8375dc13-924d-463c-99a4-89b2aadf4a9c/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/8375dc13-924d-463c-99a4-89b2aadf4a9c | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists/cmx9w92gz002nig3w8twawk6w/items/cmx9w93ej002pig3wgdcqw99z | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/lists/cmx9w92gz002nig3w8twawk6w | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/notes/cmx9w94cc002rig3wcymhobt2 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5/reminders/cmx9w95ah002tig3w8a3k72s6 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9w8z7c002lig3wy993ynb5 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T22:45:00.000Z | false | 23 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 19 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 68 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 13 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 54 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 43 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T04:10:14.920Z | false | 31 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/411b86c1-c23b-4f05-b026-e0e8443c638d | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T04:10:16.730Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T04:10:16.730Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9w9kbd003aig3wfmrp34pi/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9w83o2001uig3w2lb4mzcf | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-68ffc6d2f06645d52c4f | 200 | 1 | 2026-12-05T04:10:11.901Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx9w9gl90004igv02zr0m8nx | 200 | — | 2026-12-05T04:10:11.901Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/users/cmx9w9gl90004igv02zr0m8nx | 200 | — | 2026-12-05T04:10:11.901Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 36 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T04:09:35.358Z | false | 64 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:50:10.697Z | false | 15 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T04:10:19.749Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 5 | 2026-12-05T04:10:19.761Z | false | 29 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9w83o2001uig3w2lb4mzcf | 200 | 24 | 2026-12-05T04:10:19.803Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T04:10:20.349Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T04:10:22.186Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9w9oix004dig3wjfyq1l99 | 200 | — | 2026-12-05T04:10:22.186Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmx9w9oix004dig3wjfyq1l99/results | 200 | 0 | 2026-12-05T04:10:22.186Z | false | 21 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx9w9oix004dig3wjfyq1l99/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/experiments/cmx9w9oix004dig3wjfyq1l99/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T04:10:24.031Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/releases?version=0.0.0-audit.probe667cda5f2fafd7e6 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/releases/cmx9w9qee004kig3waqkczy5k/seen | 404 | — | — | — | 15 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9vflip009figo81z8s2qqv/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/translations | 200 | 1 | — | false | 21 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9vgyua0029ig8w07zn8x58/briefing/audio?lang=et | 200 | — | — | false | 26 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/narration | 200 | — | — | false | 42 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9vgyua0029ig8w07zn8x58/coverage | 200 | 2 | 2026-12-03T10:29:57.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/coverage | 200 | 2 | 2026-12-03T10:29:57.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9vgytv0020ig8wk9z765r5/summary | 200 | 2 | 2026-12-04T14:14:50.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/story-summary | 200 | 2 | 2026-12-04T14:14:50.000Z | false | 30 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:47:51.974Z | false | 16 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:50:10.697Z | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 4 | 2026-12-05T03:50:10.725Z | false | 23 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T04:10:28.853Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/feedback | 201 | — | 2026-12-05T04:10:30.069Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9w83o2001uig3w2lb4mzcf&paired=true&online=true | 200 | 1 | 2026-12-05T04:10:30.674Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9w9n3w0048ig3wcho45y23 | 200 | — | 2026-12-05T04:10:30.674Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T04:10:31.278Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9w9vjh0057ig3w7ag513aw | 200 | — | 2026-12-05T04:10:31.278Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9w9n3w0048ig3wcho45y23 | 200 | 1 | 2026-12-05T04:10:31.278Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9w9vjh0057ig3w7ag513aw | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T04:10:33.099Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T04:10:33.099Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/broadcasts | 200 | 1 | 2026-12-05T04:10:33.099Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9w9wy3005hig3wxxycwy85 | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9w9glf0005igv0d4rddqx3 | 200 | — | 2026-12-05T04:10:34.319Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T04:10:34.319Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9w9glf0005igv0d4rddqx3 | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T04:10:30.069Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9w9gll0007igv071rb9xab | 200 | — | 2026-12-05T04:10:11.913Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9w9n3w0048ig3wcho45y23/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9w9n3w0048ig3wcho45y23/log-consents | 201 | — | 2026-12-05T04:10:36.126Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9w9n3w0048ig3wcho45y23/log-requests | 202 | — | 2026-12-05T04:10:36.738Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9w9n3w0048ig3wcho45y23/log-requests | 200 | 1 | 2026-12-05T04:10:36.738Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/log-requests | 200 | 1 | 2026-12-05T04:10:36.738Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9w9n3w0048ig3wcho45y23/log-requests/cmx9w9zr50061ig3wnwdakkon/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9w9n3w0048ig3wcho45y23/log-requests/cmx9w9zr50061ig3wnwdakkon | 200 | 1 | 2026-12-05T04:10:36.738Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx9w9n3w0048ig3wcho45y23/log-consents/cmx9w9za5005xig3wkhz6frc6 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11T21:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 30 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 15 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 13 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 59 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 434 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T04:10:47.617Z | — | 19 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T04:10:49.445Z | false | 29 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T04:10:49.456Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607 | 200 | — | 2026-12-05T04:10:50.041Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607/url | 200 | — | 2026-12-05T04:10:50.041Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T04:10:50.041Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607/url | 200 | — | 2026-12-05T04:10:50.041Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/images | 200 | 1 | 2026-12-05T04:10:51.302Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/images/3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607/url | 200 | — | 2026-12-05T04:10:50.041Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/3d90b4bc-cc4d-4e82-b60e-9cf1f6ddd607 | 204 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T04:10:53.082Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/status | 200 | — | 2026-12-05T04:10:47.617Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T04:10:47.617Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9wa85d006aig3wcv3ilyi1 | 200 | — | 2026-12-05T04:10:47.617Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/feed | 200 | 80 | 2026-12-05T04:10:54.316Z | true | 921 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/events | 202 | — | — | — | 51 | pass | pass |
| POST /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-05T04:10:55.842Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/actions | 201 | — | 2026-12-05T04:10:56.442Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/actions | 200 | 1 | 2026-12-05T04:10:56.442Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/actions/cmx9waeyh0076ig3w12inbuhk/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9wa85d006aig3wcv3ilyi1/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 47 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 62 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/Q5dSE5OU4mTs | 302 | — | — | — | 30 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 53 | pass | pass |
| DELETE /api/v1/me/devices/cmx9wa85d006aig3wcv3ilyi1 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 320 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 330 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 499 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 41 | 2026-12-05T03:40:34.000Z | false | 52 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=et | 200 | 5 | — | false | 37 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=en | 200 | 5 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1425 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 410 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 144 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 21 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 3 |

Passed 406/406. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
