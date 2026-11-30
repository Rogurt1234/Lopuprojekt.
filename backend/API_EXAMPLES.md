# Every Hommik endpoint: curl examples

Generated from the runtime Zod route registry. Commands use Bash quoting; use `curl.exe` on Windows and JSON files with `--data-binary @body.json` if native quoting interferes.

Start the real server with `npm run dev`, register using the example request, then log in with that account. Replace the example password before real use. `cookies.txt` stores the session. Replace `ARTICLE_ID` / `ID` with actual IDs from preceding GET/POST responses. Admin routes require an account listed in `ADMIN_EMAILS`. Web Push needs a real browser subscription and configured VAPID; it returns 503 while disabled. SMTP email is off by default. Use `dev:mock` only when fixtures are wanted.

## GET /api/v1/layers

```sh
curl -i -X GET 'http://localhost:3001/api/v1/layers'
```

## GET /api/v1/layers/:id

```sh
curl -i -X GET 'http://localhost:3001/api/v1/layers/earthquakes?bbox=20,53,32,66'
```

## GET /api/v1/baltic/interconnectors

```sh
curl -i -X GET 'http://localhost:3001/api/v1/baltic/interconnectors'
```

## GET /api/v1/baltic/grid

```sh
curl -i -X GET 'http://localhost:3001/api/v1/baltic/grid'
```

## GET /api/v1/baltic/incidents

```sh
curl -i -X GET 'http://localhost:3001/api/v1/baltic/incidents'
```

## GET /api/v1/baltic/ships

```sh
curl -i -X GET 'http://localhost:3001/api/v1/baltic/ships'
```

## GET /api/v1/countries/:iso2

```sh
curl -i -X GET 'http://localhost:3001/api/v1/countries/FI'
```

## GET /api/v1/countries/:iso2/timeline

```sh
curl -i -X GET 'http://localhost:3001/api/v1/countries/FI/timeline?from=2026-11-01&to=2026-12-01'
```

## GET /api/v1/signals/central-banks

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/central-banks'
```

## GET /api/v1/signals/commodities

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/commodities'
```

## GET /api/v1/signals/predictions

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/predictions'
```

## GET /api/v1/signals/macro

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/macro?region=ee'
```

## GET /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/alert-rules'
```

## POST /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"type":"layer","params":{"layer":"earthquakes","bbox":[20,53,32,66]},"minSeverity":60}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## PUT /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -X PUT -H 'Content-Type: application/json' --data '{"id":"RULE_ID","enabled":false}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## DELETE /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE -H 'Content-Type: application/json' --data '{"id":"RULE_ID"}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## PUT /api/v1/me/alert-rules/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X PUT -H 'Content-Type: application/json' --data '{"enabled":true}' 'http://localhost:3001/api/v1/me/alert-rules/ID'
```

## DELETE /api/v1/me/alert-rules/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/alert-rules/ID'
```

## POST /api/v1/me/notifications/:id/read

```sh
curl -i -b cookies.txt -c cookies.txt -X POST 'http://localhost:3001/api/v1/me/notifications/ID/read'
```

## GET /api/v1/timeline/summary

```sh
curl -i -X GET 'http://localhost:3001/api/v1/timeline/summary?from=2026-11-29&to=2026-12-01&bucket=hour'
```

## GET /api/v1/events

```sh
curl -i -X GET 'http://localhost:3001/api/v1/events?minImportance=30&limit=100'
```

## GET /api/v1/events/:id/briefing

```sh
curl -i -X GET 'http://localhost:3001/api/v1/events/ID/briefing?language=et'
```

## GET /api/v1/stream

```sh
curl -i -N -X GET 'http://localhost:3001/api/v1/stream?symbols=AAPL,MSFT&lastEventId=0'
```

## GET /api/v1/markets/heatmap

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/heatmap?universe=baltic'
```

## GET /api/v1/markets/movers

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/movers?universe=us&limit=10'
```

## GET /api/v1/markets/compare

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/compare?symbols=AAPL,MSFT&range=1Y'
```

## GET /api/v1/markets/whatif

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02'
```

## GET /api/v1/markets/:symbol/candles

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/AAPL/candles?range=1M&interval=1d'
```

## GET /api/v1/markets/:symbol/news

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/AAPL/news?limit=20'
```

## GET /api/v1/markets/:symbol/profile

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/AAPL/profile'
```

## GET /api/v1/admin/feeds

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/admin/feeds'
```

## GET /api/v1/me/news-filters

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/news-filters'
```

## POST /api/v1/me/news-filters

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"kind":"keyword","value":"horoskoop"}' 'http://localhost:3001/api/v1/me/news-filters'
```

## DELETE /api/v1/me/news-filters/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/news-filters/ID'
```

## GET /api/v1/dashboard

```sh
curl -i -X GET 'http://localhost:3001/api/v1/dashboard'
```

## GET /api/v1/news

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news?sort=top&region=world&limit=20'
```

## GET /api/v1/news/sources

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/sources'
```

## GET /api/v1/news/stories

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/stories'
```

## GET /api/v1/news/trending

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/trending'
```

## GET /api/v1/search

```sh
curl -i -X GET 'http://localhost:3001/api/v1/search?q=energia'
```

## GET /api/v1/weather

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather'
```

## GET /api/v1/weather/compare

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather/compare?cities=tallinn,tartu'
```

## GET /api/v1/cities

```sh
curl -i -X GET 'http://localhost:3001/api/v1/cities'
```

## GET /api/v1/electricity

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity'
```

## GET /api/v1/electricity/window

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/window'
```

## GET /api/v1/electricity/appliances

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/appliances'
```

## GET /api/v1/electricity/cost

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/cost?kwh=2&durationMinutes=90&day=today'
```

## GET /api/v1/electricity/stats

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/stats?period=week'
```

## GET /api/v1/markets

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets'
```

## GET /api/v1/markets/search

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/search?q=apple'
```

## GET /api/v1/markets/:symbol

```sh
curl -i -X GET 'http://localhost:3001/api/v1/markets/AAPL?range=1M'
```

## GET /api/v1/currency

```sh
curl -i -X GET 'http://localhost:3001/api/v1/currency'
```

## GET /api/v1/currency/convert

```sh
curl -i -X GET 'http://localhost:3001/api/v1/currency/convert?from=EUR&to=USD&amount=100'
```

## GET /api/v1/currency/history

```sh
curl -i -X GET 'http://localhost:3001/api/v1/currency/history?code=USD&days=30'
```

## GET /api/v1/nameday

```sh
curl -i -X GET 'http://localhost:3001/api/v1/nameday'
```

## GET /api/v1/calendar/today

```sh
curl -i -X GET 'http://localhost:3001/api/v1/calendar/today'
```

## GET /api/v1/transport/stops

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/stops?q=Estonia'
```

## GET /api/v1/transport/departures

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/departures?stopId=1627'
```

## GET /api/v1/push/key

```sh
curl -i -X GET 'http://localhost:3001/api/v1/push/key'
```

## POST /api/v1/auth/register

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com","password":"a-private-password-123","displayName":"Mari"}' 'http://localhost:3001/api/v1/auth/register'
```

## POST /api/v1/auth/login

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com","password":"a-private-password-123"}' 'http://localhost:3001/api/v1/auth/login'
```

## POST /api/v1/auth/logout

```sh
curl -i -b cookies.txt -c cookies.txt -X POST 'http://localhost:3001/api/v1/auth/logout'
```

## GET /api/v1/auth/me

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/auth/me'
```

## GET /api/v1/me/preferences

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/preferences'
```

## PUT /api/v1/me/preferences

```sh
curl -i -b cookies.txt -c cookies.txt -X PUT -H 'Content-Type: application/json' --data '{"language":"et","readingHistoryEnabled":true,"digestEmailEnabled":false,"layout":["electricity","news","weather"]}' 'http://localhost:3001/api/v1/me/preferences'
```

## GET /api/v1/me/saved

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/saved'
```

## POST /api/v1/me/saved

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/saved'
```

## DELETE /api/v1/me/saved/:articleId

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/saved/ARTICLE_ID'
```

## GET /api/v1/me/alerts

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/alerts'
```

## POST /api/v1/me/alerts

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"thresholdCentsKwhWithVat":5,"enabled":true}' 'http://localhost:3001/api/v1/me/alerts'
```

## DELETE /api/v1/me/alerts/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/alerts/ID'
```

## GET /api/v1/me/notifications

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/notifications'
```

## PATCH /api/v1/me/notifications/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X PATCH -H 'Content-Type: application/json' --data '{"read":true}' 'http://localhost:3001/api/v1/me/notifications/ID'
```

## POST /api/v1/me/push-subscriptions

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"endpoint":"https://fcm.googleapis.com/fcm/send/REAL_BROWSER_ENDPOINT","keys":{"p256dh":"REAL_BROWSER_P256DH_KEY","auth":"REAL_BROWSER_AUTH_KEY"}}' 'http://localhost:3001/api/v1/me/push-subscriptions'
```

## DELETE /api/v1/me/push-subscriptions/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/push-subscriptions/ID'
```

## GET /api/v1/me/portfolio

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/portfolio'
```

## POST /api/v1/me/portfolio

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"symbol":"AAPL","quantity":2,"buyPrice":150,"currency":"USD","boughtAt":"2026-01-05"}' 'http://localhost:3001/api/v1/me/portfolio'
```

## PUT /api/v1/me/portfolio/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X PUT -H 'Content-Type: application/json' --data '{"quantity":3}' 'http://localhost:3001/api/v1/me/portfolio/ID'
```

## DELETE /api/v1/me/portfolio/:id

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/portfolio/ID'
```

## GET /api/v1/me/stops

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/stops'
```

## POST /api/v1/me/stops

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"stopId":"1627"}' 'http://localhost:3001/api/v1/me/stops'
```

## DELETE /api/v1/me/stops/:stopId

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/stops/1627'
```

## GET /api/v1/me/digest/today

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/digest/today'
```

## POST /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -X POST -H 'Content-Type: application/json' --data '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/history'
```

## GET /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/history'
```

## DELETE /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -X DELETE 'http://localhost:3001/api/v1/me/history'
```

## GET /api/v1/me/recommendations

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/me/recommendations'
```

## GET /api/v1/admin/jobs

```sh
curl -i -b cookies.txt -c cookies.txt -X GET 'http://localhost:3001/api/v1/admin/jobs'
```

## GET /health

```sh
curl -i 'http://localhost:3001/health'
```

## GET /api/openapi.json

```sh
curl -i 'http://localhost:3001/api/openapi.json'
```

## GET /api/docs/

```sh
curl -i 'http://localhost:3001/api/docs/'
```
