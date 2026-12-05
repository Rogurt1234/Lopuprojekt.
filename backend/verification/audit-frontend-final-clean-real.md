# Real backend endpoint audit (frontend-final-clean-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 53 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 12 | — | — | 26 | pass | pass |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2547 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:45:53.856Z | false | 26 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:46:07.607Z | false | 124 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:46:07.737Z | false | 47 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 10 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 7 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 80 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 181 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 0 | — | true | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-05T03:46:08.199Z | false | 82 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 73 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 371 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 705 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 11 | — | false | 114 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 118 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 396 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 309 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:46:10.941Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T03:46:10.958Z | false | 14 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:46:10.975Z | false | 17 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 36 | pass | pass |
| POST /api/v1/me/saved | 404 | — | — | — | 6 | pass | FAIL · Unexpected server error: ARTICLE_NOT_FOUND. |
| GET /api/v1/me/saved | 200 | 0 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/missing | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:46:13.384Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:46:13.384Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:46:13.438Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9vemny0001igbs15q2myj2 | 200 | — | 2026-12-05T03:46:13.438Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vemmf004nign4scjn3f5n | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 18 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9veoyq004pign434ek80dr | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9veoyq004pign434ek80dr | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 105 | pass | pass |
| POST /api/v1/me/history | 404 | — | — | — | 11 | pass | FAIL · Unexpected server error: ARTICLE_NOT_FOUND. |
| GET /api/v1/me/history | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 0 | — | false | 11 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:46:20.669Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:46:20.669Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9ves8t004tign4fvyhjjyx | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 0 | — | false | 33 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | — | true | 64 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-05T02:36:30.262Z | false | 770 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | false | 1567 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 745 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 0 | — | true | 37 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 26 | 2026-12-05T00:00:00.000Z | false | 891 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | false | 2422 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T02:55:00.000Z | false | 106 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T02:45:00.000Z | false | 1426 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:45:00.000Z | true | 1311 | pass | pass |
| GET /api/v1/countries/EE | 200 | 0 | 2026-12-05T03:45:00.000Z | true | 265 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 0 | — | true | 53 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | true | 2424 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 482 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:30:00.000Z | false | 172 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 229 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 181 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 226 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 205 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 0 | — | true | 2413 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 995 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 242 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 13 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796442000/0/0/0.png | 200 | — | — | — | 173 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:46:39.017Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:46:39.017Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:46:39.017Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vf6eh0055ign4lqrs5v9f | 200 | — | 2026-12-05T03:46:39.017Z | — | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:46:40.306Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9vf7ea0003igbs9au7qaxq/read | 200 | — | 2026-12-05T03:46:40.306Z | — | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:46:40.306Z | false | 44 | pass | pass · Replay strictly after Last-Event-ID 14 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:46:42.057Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vf8qx0057ign4yposzsqi | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:46:43.272Z | — | 31 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 13 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:46:45.129Z | false | 74 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:46:45.716Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/0a842217-bfd4-45e6-8f08-b66401c7f9f5 | 200 | 0 | 2026-12-05T03:46:45.707Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/1e3a14af-9334-4724-b186-adcdfed636b0 | 200 | — | 2026-12-05T03:46:45.129Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/0a842217-bfd4-45e6-8f08-b66401c7f9f5/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vf9oo0058ign4o4g38omj/home | 200 | — | 2026-12-05T03:46:45.707Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9vf9oo0058ign4o4g38omj/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vf9oo0058ign4o4g38omj/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:46:51.125Z | false | 16 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vf9oo0058ign4o4g38omj/home-commands/claim | 200 | — | — | false | 31 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vf9oo0058ign4o4g38omj/home-commands/audit-missing/result | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/0a842217-bfd4-45e6-8f08-b66401c7f9f5 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:46:54.170Z | false | 22 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:46:54.170Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9vfi3d005aign4yfob9bsa | 200 | 0 | 2026-12-05T03:46:54.170Z | false | 12 | pass | pass |
| PATCH /api/v1/households/cmx9vfi3d005aign4yfob9bsa | 200 | — | 2026-12-05T03:46:54.170Z | false | 46 | pass | pass |
| GET /api/v1/households/cmx9vfi3d005aign4yfob9bsa/space | 200 | — | 2026-12-05T03:46:54.170Z | false | 43 | pass | pass |
| GET /api/v1/households/cmx9vfi3d005aign4yfob9bsa/invites | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/invites | 503 | — | — | — | 10 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/members/missing | 404 | — | — | — | 473 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists | 201 | — | 2026-12-05T03:46:58.544Z | false | 164 | pass | pass |
| PATCH /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists/cmx9vflgw005cign4ke1zwgom | 200 | — | 2026-12-05T03:46:58.544Z | false | 97 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists/cmx9vflgw005cign4ke1zwgom/items | 201 | — | 2026-12-05T03:46:59.620Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists/cmx9vflgw005cign4ke1zwgom/items/cmx9vfmar005eign40yb93nro | 200 | — | 2026-12-05T03:46:59.620Z | false | 52 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/notes | 201 | — | 2026-12-05T03:47:00.820Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9vfi3d005aign4yfob9bsa/notes/cmx9vfn84005gign4f4va0i5p | 200 | — | 2026-12-05T03:47:00.820Z | false | 43 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/reminders | 201 | — | 2026-12-05T03:47:02.040Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9vfi3d005aign4yfob9bsa/reminders/cmx9vfo5z005iign4cuv9h3xe | 200 | — | 2026-12-05T03:47:02.040Z | false | 289 | pass | pass |
| POST /api/v1/households/cmx9vfi3d005aign4yfob9bsa/notices/missing/read | 404 | — | — | — | 2606 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 194 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:47:05.978Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx9vfi3d005aign4yfob9bsa/devices/cmx9vfr7d005jign4azk076ni | 200 | — | 2026-12-05T03:46:54.170Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9vfr7d005jign4azk076ni/household | 200 | — | 2026-12-05T03:47:02.040Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vfr7d005jign4azk076ni/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9vfr7d005jign4azk076ni/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/devices/cmx9vfr7d005jign4azk076ni | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:47:09.496Z | false | 31 | pass | pass |
| DELETE /api/v1/me/parcels/724d105a-eb91-4c60-90eb-b901ec397b6e | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:47:11.776Z | false | 1409 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 274 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0a9695b7-6f7e-434c-b91b-7fb364fa31a4 | 200 | — | 2026-12-05T03:47:11.776Z | false | 32 | pass | pass |
| POST /api/v1/me/calendars/connections/0a9695b7-6f7e-434c-b91b-7fb364fa31a4/events | 503 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0a9695b7-6f7e-434c-b91b-7fb364fa31a4 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists/cmx9vflgw005cign4ke1zwgom/items/cmx9vfmar005eign40yb93nro | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/lists/cmx9vflgw005cign4ke1zwgom | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/notes/cmx9vfn84005gign4f4va0i5p | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa/reminders/cmx9vfo5z005iign4cuv9h3xe | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9vfi3d005aign4yfob9bsa | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T22:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 40 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T03:47:22.660Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/f6839217-10b1-428e-a332-9e09fd3cb183 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:47:24.487Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:47:24.487Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9vg5hj005zign4700i9wi7/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vek26004hign446o85d7z | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-030b8b8097d9f15ad1ea | 200 | 1 | 2026-12-05T03:47:19.661Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vg1rg0004igbs1531f2za | 200 | — | 2026-12-05T03:47:19.661Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vg1rg0004igbs1531f2za | 200 | — | 2026-12-05T03:47:19.661Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 25 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T03:46:38.752Z | false | 43 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 14 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:47:27.513Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 1 | 2026-12-05T03:47:27.525Z | false | 23 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vek26004hign446o85d7z | 200 | 24 | 2026-12-05T03:47:27.559Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:47:28.111Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:47:29.944Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vg9p30072ign49kw1lsv1 | 200 | — | 2026-12-05T03:47:29.944Z | false | 19 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vg9p30072ign49kw1lsv1/results | 200 | 0 | 2026-12-05T03:47:29.944Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx9vg9p30072ign49kw1lsv1/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/experiments/cmx9vg9p30072ign49kw1lsv1/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:47:31.782Z | false | 21 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/releases?version=0.0.0-audit.probef4607017b88b3e4e | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/releases/cmx9vgbkh0079ign4y6nmgpof/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9vflip009figo81z8s2qqv/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/translations | 200 | 1 | — | false | 32 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9vfqtb01rhigo8yigasvyp/briefing/audio?lang=et | 200 | — | — | false | 47 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 16 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/narration | 200 | — | — | true | 38 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9vfqtb01rhigo8yigasvyp/coverage | 200 | 2 | 2026-12-04T04:08:00.000Z | false | 31 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/coverage | 200 | 2 | 2026-12-04T04:08:00.000Z | false | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9vfqss01r8igo84yd8s1br/summary | 200 | 2 | 2026-12-04T22:35:42.000Z | false | 40 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/story-summary | 200 | 2 | 2026-12-04T22:35:42.000Z | false | 58 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:46:55.008Z | false | 27 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 41 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 32 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:47:36.585Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/analytics-settings | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/feedback | 201 | — | 2026-12-05T03:47:37.787Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vek26004hign446o85d7z&paired=true&online=true | 200 | 1 | 2026-12-05T03:47:38.386Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9vg8a7006xign49gq54nsk | 200 | — | 2026-12-05T03:47:38.386Z | false | 21 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:47:38.991Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vggoe007wign4n3f56zkz | 200 | — | 2026-12-05T03:47:38.991Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vg8a7006xign49gq54nsk | 200 | 1 | 2026-12-05T03:47:38.991Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9vggoe007wign4n3f56zkz | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:47:40.810Z | false | 28 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T03:47:40.810Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/broadcasts | 200 | 1 | 2026-12-05T03:47:40.810Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9vgi2x0086ign4ojl68faf | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vg1rm0005igbsuidksjeq | 200 | — | 2026-12-05T03:47:42.023Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T03:47:42.023Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9vg1rm0005igbsuidksjeq | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T03:47:37.787Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9vg1rs0007igbsnftfmh1u | 200 | — | 2026-12-05T03:47:19.672Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vg8a7006xign49gq54nsk/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx9vg8a7006xign49gq54nsk/log-consents | 201 | — | 2026-12-05T03:47:43.830Z | false | 19 | pass | pass |
| POST /api/v1/admin/devices/cmx9vg8a7006xign49gq54nsk/log-requests | 202 | — | 2026-12-05T03:47:44.440Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9vg8a7006xign49gq54nsk/log-requests | 200 | 1 | 2026-12-05T03:47:44.440Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vg8a7006xign49gq54nsk/log-requests | 200 | 1 | 2026-12-05T03:47:44.440Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9vg8a7006xign49gq54nsk/log-requests/cmx9vgkvr008qign4i2d0k4hk/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vg8a7006xign49gq54nsk/log-requests/cmx9vgkvr008qign4i2d0k4hk | 200 | 1 | 2026-12-05T03:47:44.440Z | false | 17 | pass | pass |
| DELETE /api/v1/me/devices/cmx9vg8a7006xign49gq54nsk/log-consents/cmx9vgkeu008mign4d3b5iqgj | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11T21:00:00.000Z | true | 33 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 38 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 15 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 70 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 56 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 174 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 570 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 23 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 219 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 401 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 84 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:47:55.726Z | — | 22 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:47:57.234Z | false | 89 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:47:57.251Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/9f27f765-3080-436f-94be-157d8c5288a3 | 200 | — | 2026-12-05T03:47:57.769Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/9f27f765-3080-436f-94be-157d8c5288a3/url | 200 | — | 2026-12-05T03:47:57.769Z | false | 27 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=9f27f765-3080-436f-94be-157d8c5288a3&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=9f27f765-3080-436f-94be-157d8c5288a3&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:47:57.769Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/9f27f765-3080-436f-94be-157d8c5288a3/url | 200 | — | 2026-12-05T03:47:57.769Z | false | 30 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=9f27f765-3080-436f-94be-157d8c5288a3&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/images | 200 | 1 | 2026-12-05T03:47:59.023Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9vgtla008zign4kerlzq1r/images/9f27f765-3080-436f-94be-157d8c5288a3/url | 200 | — | 2026-12-05T03:47:57.769Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/9f27f765-3080-436f-94be-157d8c5288a3 | 204 | — | — | — | 1555 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:48:01.912Z | false | 179 | pass | pass |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/status | 200 | — | 2026-12-05T03:47:55.726Z | — | 23 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:47:55.726Z | false | 77 | pass | pass |
| PATCH /api/v1/me/devices/cmx9vgtla008zign4kerlzq1r | 200 | — | 2026-12-05T03:47:55.726Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| PUT /api/v1/devices/cmx9vgtla008zign4kerlzq1r/display-settings | 200 | 11 | — | — | 254 | pass | pass |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/feed | 200 | 80 | 2026-12-05T03:48:03.298Z | true | 1122 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9vgtla008zign4kerlzq1r/events | 202 | — | — | — | 79 | pass | pass |
| POST /api/v1/devices/cmx9vgtla008zign4kerlzq1r/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-05T03:48:04.954Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9vgtla008zign4kerlzq1r/actions | 201 | — | 2026-12-05T03:48:05.559Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/actions | 200 | 1 | 2026-12-05T03:48:05.559Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9vgtla008zign4kerlzq1r/actions/cmx9vh16e009uign44z64uopq/ack | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9vgtla008zign4kerlzq1r/update?version=7.0.0&channel=stable | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/_rgqJ0lJBJVB | 302 | — | — | — | 35 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 70 | pass | pass |
| DELETE /api/v1/me/devices/cmx9vgtla008zign4kerlzq1r | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 344 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 540 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 41 | 2026-12-05T03:40:34.000Z | false | 46 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=et | 200 | 5 | — | false | 31 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=en | 200 | 5 | — | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 216 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 189 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 231 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 318 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 1012 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1687 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 2248 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 445 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 152 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 168 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 1020 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 23 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 3 |

Passed 402/406. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
