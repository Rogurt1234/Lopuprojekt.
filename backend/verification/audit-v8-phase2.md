# Real backend endpoint audit (v8-phase2)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 47 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 19 | — | — | 20 | pass | pass |
| GET /api/v1/news/sources | 200 | 19 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 84 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-01T08:08:44.000Z | false | 1301 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-01T08:22:00.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-07 | false | 630 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-01T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-01T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-11-30T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-11-30 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 3 | 2026-12-01 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-01T08:06:00.000Z | false | 266 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 71 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-01T07:40:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-11-30 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=USD&days=30 | 200 | 21 | 2026-11-30 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-01T14:00:00.000+02:00 | false | 384 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 24 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 212 | pass | pass |
| GET /api/v1/calendar/today | 200 | 3 | 2026-12-24 | false | 109 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 343 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 19 | — | — | 31 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 19 | — | — | 19 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-01T08:22:00.000Z | — | 4 | pass | pass |
| DELETE /api/v1/me/saved/cmx4fqjgw004eigicbxdpdool | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-01T08:28:52.429Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-01T08:28:52.429Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-01T08:28:52.464Z | false | 6 | pass | pass |
| PATCH /api/v1/me/notifications/cmx4fqpnz0001igoouel5mg2z | 200 | — | 2026-12-01T08:28:52.464Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alerts/cmx4fqpn1005xigic2kg14ns3 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 3 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| PUT /api/v1/me/portfolio/cmx4fqpp6005zigic0ghr7o7f | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx4fqpp6005zigic0ghr7o7f | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-07 | false | 291 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-01T08:28:52.858Z | — | 8 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-01T08:15:00.000Z | false | 20 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-01T08:28:52.907Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-01T08:28:52.907Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx4fqq0b0063igicm4cpwb09 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-01T08:28:50.128Z | — | 6 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-01T08:28:50.128Z | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 22 | — | false | 5 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 2 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 19 | 2026-12-01T08:22:00.000Z | false | 49 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 21 | 2026-12-01T07:20:46.193Z | false | 39 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | false | 41 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 2 | 2026-11-30T20:24:20.000Z | false | 78 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 23 | 2026-12-01T01:35:00.000Z | false | 259 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 76 | 2026-12-01T00:00:00.000Z | false | 53 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 219 | 2026-12-01T07:59:32.000Z | false | 171 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-01T07:55:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-01T07:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 82 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-01T08:15:00.000Z | false | 203 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-01T08:15:00.000Z | false | 217 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-01T08:05:03.000Z | false | 71 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-01 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-01T08:18:50.000Z | false | 183 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-01T02:30:19.613Z | false | 2393 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-01T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 48 | 2026-12-01T08:00:01.000Z | false | 461 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T08:28:57.403Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-01T08:28:57.403Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-01T08:28:57.403Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx4fqth60066igicv1ysuvzn | 200 | — | 2026-12-01T08:28:57.403Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-01T08:28:57.647Z | false | 3 | pass | pass |
| POST /api/v1/me/notifications/cmx4fqtnz0003igoovsjcvyht/read | 200 | — | 2026-12-01T08:28:57.647Z | — | 11 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-01T08:28:57.647Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 1689 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T08:28:57.713Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx4fqtpt0068igicolmxvyvf | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T08:28:57.734Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-01T08:28:57.822Z | false | 36 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-01T08:28:57.856Z | false | 28 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5d6ded2e-95f8-4428-bb22-92058c5c4d08 | 200 | 0 | 2026-12-01T08:28:57.849Z | false | 4 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/9b2e804d-8b07-492e-842d-9d1ba31a3e62 | 200 | — | 2026-12-01T08:28:57.822Z | false | 3 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5d6ded2e-95f8-4428-bb22-92058c5c4d08/switch | 409 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx4fqtqd0069igica21weng2/home | 200 | — | 2026-12-01T08:28:57.849Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx4fqtqd0069igica21weng2/home/actions | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx4fqtqd0069igica21weng2/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-01T08:28:57.976Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx4fqtqd0069igica21weng2/home-commands/claim | 200 | — | — | false | 14 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx4fqtqd0069igica21weng2/home-commands/audit-missing/result | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5d6ded2e-95f8-4428-bb22-92058c5c4d08 | 204 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-07T21:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 19 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 24 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 27 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 32 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 24 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 24 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 23 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 24 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-07T21:00:00.000Z | true | 202 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 348 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 6 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 4 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 4 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T08:28:58.977Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx4fquow006aigicj5voxjwc/status | 200 | — | 2026-12-01T08:28:58.977Z | — | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-01T08:28:58.977Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx4fquow006aigicj5voxjwc | 200 | — | 2026-12-01T08:28:58.977Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmx4fquow006aigicj5voxjwc/display-settings | 200 | 10 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx4fquow006aigicj5voxjwc/display-settings | 200 | 10 | — | — | 19 | pass | pass |
| GET /api/v1/devices/cmx4fquow006aigicj5voxjwc/feed | 200 | 80 | 2026-12-01T08:28:59.062Z | true | 3034 | pass | pass |
| POST /api/v1/devices/cmx4fquow006aigicj5voxjwc/events | 202 | — | — | — | 47 | pass | pass |
| POST /api/v1/devices/cmx4fquow006aigicj5voxjwc/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-01T08:29:02.142Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx4fquow006aigicj5voxjwc/actions | 201 | — | 2026-12-01T08:29:02.160Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx4fquow006aigicj5voxjwc/actions | 200 | 1 | 2026-12-01T08:29:02.160Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx4fquow006aigicj5voxjwc/actions/cmx4fqx5c0076igic8v0s2zsd/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx4fquow006aigicj5voxjwc/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 3 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 3 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 3 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/g4x5seiABVRI | 302 | — | — | — | 17 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 2 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-01T08:28:58.977Z | — | 10 | pass | pass |
| DELETE /api/v1/me/devices/cmx4fquow006aigicj5voxjwc | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 297 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 277 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 2 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 53 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 54 | 2026-12-01T08:06:00.000Z | false | 445 | pass | pass |
| GET /api/v1/events/cmx3wq3ar00k7ig64hciknmv0/briefing?language=et | 200 | 5 | — | false | 61 | pass | pass |
| GET /api/v1/events/cmx3wq3ar00k7ig64hciknmv0/briefing?language=en | 200 | 5 | — | false | 52 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-11-30T21:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-11-30T21:00:00.000Z | false | 199 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 20 | 2026-11-30T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-11-30T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-11-30T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-11-30T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1177 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 890 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 217 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 5 | — | false | 19 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 6 | 2026-11-30T17:21:28.000Z | false | 162 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-11-30T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-11-30T16:06:38.584Z | false | 18 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-11-30T16:06:38.608Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 42 |

Passed 212/212. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
