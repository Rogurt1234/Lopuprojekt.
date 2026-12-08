# Every Hommik endpoint: curl examples

Generated from the runtime Zod route registry. Commands use Bash quoting; use `curl.exe` on Windows and JSON files with `--data-binary @body.json` if native quoting interferes.

Start the real server with `npm run dev`, register using the example request, then log in with that account. Replace the example password before real use. `cookies.txt` stores the session. Replace `ARTICLE_ID` / `ID` with actual IDs from preceding GET/POST responses. Admin routes require verified email and an operator-granted role using admin:grant; eligibility is listed in `ADMIN_EMAILS`. Web Push needs a real browser subscription and configured VAPID; it returns 503 while disabled. SMTP email is off by default. Use `dev:mock` only when fixtures are wanted.

For a display, save `deviceToken` from registration as `DEVICE_TOKEN` in your shell and replace `ID` in device paths with its `deviceId`. The phone uses account cookies to pair and edit settings. Replace code/token/action/scene IDs and the engagement timestamp with fresh values. Tariff creation examples intentionally overlap seeded current rows and return 409; use newly verified values and validity periods to publish a change. The release example needs a real approved HTTPS host, archive size and checksum before it can be accepted. Media is binary WebP, radar tiles are PNG and short links return a 302 Location. For radar, use an advertised tileUrl from /weather/radar and substitute z/x/y within zoom 0–7.

For a fresh screen feedback form, capture DEVICE_GENERATION from the generation in device status and send X-Hommik-Generation with the report. Preserve that generation on retries and discard the form on OWNERSHIP_CHANGED or PRIVATE_CONTEXT_CHANGED; never relabel an old comment under a new owner.

## GET /api/v1/electricity/now-summary

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/now-summary'
```

## GET /api/v1/electricity/month

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/month'
```

## GET /api/v1/electricity/plan

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/plan'
```

## GET /api/v1/signals/euribor

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/euribor'
```

## GET /api/v1/screen

```sh
curl -i -X GET 'http://localhost:3001/api/v1/screen'
```

## GET /api/v1/transport/stops/nearby

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/stops/nearby'
```

## GET /api/v1/transport/vehicles

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/vehicles'
```

## GET /api/v1/transport/lines/:id/shape

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/lines/ID/shape'
```

## PUT /api/v1/me/stops/:stopId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/me/stops/1627'
```

## POST /api/v1/onboarding/address

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/onboarding/address'
```

## GET /api/v1/public/intro

```sh
curl -i -X GET 'http://localhost:3001/api/v1/public/intro'
```

## GET /api/v1/me/admin-mode

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/admin-mode'
```

## PUT /api/v1/me/admin-mode

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/me/admin-mode'
```

## GET /api/v1/onboarding/questions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding/questions'
```

## PUT /api/v1/onboarding/answers/:questionId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/onboarding/answers/QUESTION_ID'
```

## GET /api/v1/me/loan

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/loan'
```

## PUT /api/v1/me/loan

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/me/loan'
```

## POST /api/v1/me/usage

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/usage'
```

## GET /api/v1/admin/stats/users

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/stats/users'
```

## GET /api/v1/admin/stats/onboarding

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/stats/onboarding'
```

## GET /api/v1/admin/stats/usage

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/stats/usage'
```

## GET /api/v1/admin/stats/devices

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/stats/devices'
```

## GET /api/v1/admin/stats/system

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/stats/system'
```

## POST /api/v1/client-errors

```sh
curl -i -X POST 'http://localhost:3001/api/v1/client-errors'
```

## GET /api/v1/admin/client-errors

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/client-errors'
```

## GET /api/v1/img

```sh
curl -i -X GET 'http://localhost:3001/api/v1/img'
```

## GET /api/v1/img/info

```sh
curl -i -X GET 'http://localhost:3001/api/v1/img/info'
```

## GET /api/v1/me/images

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/images'
```

## POST /api/v1/me/images

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/images'
```

## PATCH /api/v1/me/images/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH 'http://localhost:3001/api/v1/me/images/ID'
```

## DELETE /api/v1/me/images/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/images/ID'
```

## POST /api/v1/me/images/:id/url

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/images/ID/url'
```

## GET /api/v1/devices/:id/images

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/devices/ID/images'
```

## POST /api/v1/devices/:id/images/:imageId/url

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/devices/ID/images/IMAGE_ID/url'
```

## GET /api/v1/demo/catalog

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/demo/catalog'
```

## GET /api/v1/capabilities

```sh
curl -i -X GET 'http://localhost:3001/api/v1/capabilities'
```

## GET /api/v1/i18n/:lang

```sh
curl -i -X GET 'http://localhost:3001/api/v1/i18n/LANG'
```

## GET /api/v1/me/activity

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/activity'
```

## GET /api/v1/settings/schema

```sh
curl -i -X GET 'http://localhost:3001/api/v1/settings/schema'
```

## GET /api/v1/me/feature-flags

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/feature-flags'
```

## GET /api/v1/devices/:id/feature-flags

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/feature-flags'
```

## GET /api/v1/admin/feature-flags/evaluate

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/feature-flags/evaluate?key=device.broadcasts&deviceId=DEVICE_ID'
```

## GET /api/v1/admin/data-quality

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/data-quality?hours=24&sourceId=err-et'
```

## GET /api/v1/admin/data-quality/alerts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/data-quality/alerts?status=open&limit=50'
```

## POST /api/v1/admin/data-quality/alerts/:id/ack

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{}' 'http://localhost:3001/api/v1/admin/data-quality/alerts/ID/ack'
```

## POST /api/v1/me/feedback

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"requestId":"f7da7a90-2035-491f-a89a-a32bd3f76695","itemType":"article","itemId":"ARTICLE_ID","issue":"category","comment":"Please review the category.","context":{"title":null,"sourceId":null,"expectedCategory":"science","expectedCountry":null,"expectedPriceCentsKwh":null}}' 'http://localhost:3001/api/v1/me/feedback?limit=50'
```

## GET /api/v1/me/feedback

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/feedback?limit=50'
```

## POST /api/v1/devices/:id/feedback

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"requestId":"d53414b6-86f1-4984-88fb-f2eeb8bd7c83","itemType":"weather","itemId":"tallinn","issue":"other","comment":"Please review these readings.","context":{"title":null,"sourceId":null,"expectedCategory":null,"expectedCountry":null,"expectedPriceCentsKwh":null}}' 'http://localhost:3001/api/v1/devices/ID/feedback'
```

## PUT /api/v1/admin/feedback/:id/label

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"articleId":"ARTICLE_ID","correction":{"kind":"category","category":"science"}}' 'http://localhost:3001/api/v1/admin/feedback/ID/label'
```

## GET /api/v1/admin/classifier-examples

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/classifier-examples?kind=category&limit=50'
```

## GET /api/v1/me/analytics-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/analytics-settings'
```

## PUT /api/v1/me/analytics-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"enabled":true}' 'http://localhost:3001/api/v1/me/analytics-settings'
```

## GET /api/v1/devices/:id/analytics-settings

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/analytics-settings'
```

## POST /api/v1/analytics/events

```sh
curl -i -X POST -H 'Content-Type: application/json' --data '{"batchId":"ed928ab5-0439-41b8-8ee8-e4ee9a763b60","consented":true,"events":[{"kind":"feature.use","feature":"weather","scene":null,"occurredAt":"2026-12-04T07:30:00+02:00","count":1}]}' 'http://localhost:3001/api/v1/analytics/events'
```

## POST /api/v1/devices/:id/analytics/events

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"batchId":"fb63df14-a839-4a2d-b547-86a3f245be5d","consented":true,"events":[{"kind":"scene.view","feature":"weather","scene":"weather","occurredAt":"2026-12-04T07:30:00+02:00","count":1}]}' 'http://localhost:3001/api/v1/devices/ID/analytics/events'
```

## GET /api/v1/admin/analytics

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/analytics?from=2026-12-01&to=2026-12-04'
```

## GET /api/v1/me/email-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/email-settings'
```

## PUT /api/v1/me/email-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"categories":{"digest":true,"alerts":false,"invites":true,"weeklyRecap":false}}' 'http://localhost:3001/api/v1/me/email-settings'
```

## GET /api/v1/email/unsubscribe

```sh
curl -i -X GET 'http://localhost:3001/api/v1/email/unsubscribe?token=TOKEN_FROM_EMAIL'
```

## POST /api/v1/email/unsubscribe

```sh
curl -i -X POST -H 'Content-Type: application/json' --data '{"confirm":true}' 'http://localhost:3001/api/v1/email/unsubscribe?token=TOKEN_FROM_EMAIL'
```

## POST /api/v1/email/bounces

```sh
curl -i -H "X-Hommik-Timestamp: $BOUNCE_TIMESTAMP" -H "X-Hommik-Signature: $BOUNCE_SIGNATURE" -X POST -H 'Content-Type: application/json' --data '{"eventId":"33333333-2222-4333-8444-555555555555","deliveryId":"11111111-2222-4333-8444-555555555555","type":"hard","occurredAt":"2026-12-03T08:00:00.000Z"}' 'http://localhost:3001/api/v1/email/bounces'
```

## GET /api/v1/admin/email/deliveries

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/email/deliveries?status=failed&limit=20'
```

## GET /api/v1/admin/email/suppressions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/email/suppressions?reason=hard_bounce&limit=20'
```

## DELETE /api/v1/admin/email/suppressions/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/admin/email/suppressions/ID'
```

## GET /api/v1/me/push-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/push-settings'
```

## PUT /api/v1/me/push-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"categories":{"electricity":true,"world":false},"quietHours":{"from":"23:00","to":"07:00"}}' 'http://localhost:3001/api/v1/me/push-settings'
```

## GET /api/v1/me/push-subscriptions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/push-subscriptions'
```

## GET /api/v1/admin/experiments

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/experiments'
```

## POST /api/v1/admin/experiments

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"key":"news-weather-order","title":{"et":"Uudiste ja ilma järjekord","en":"News and weather order"},"unit":"device","kind":"scene_order","conversion":"tap","startsAt":"2026-12-01T00:00:00.000Z","endsAt":"2026-12-20T00:00:00.000Z","variants":[{"id":"a","weightBps":5000,"sceneOrder":["news","weather","electricity"],"durationSec":null},{"id":"b","weightBps":5000,"sceneOrder":["weather","news","electricity"],"durationSec":null}]}' 'http://localhost:3001/api/v1/admin/experiments'
```

## PATCH /api/v1/admin/experiments/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"status":"running","expectedRevision":1}' 'http://localhost:3001/api/v1/admin/experiments/ID'
```

## GET /api/v1/admin/experiments/:id/results

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/experiments/ID/results'
```

## GET /api/v1/me/experiments

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/experiments'
```

## POST /api/v1/me/experiments/:id/events

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"day":"2026-12-04","kind":"exposure"}' 'http://localhost:3001/api/v1/me/experiments/ID/events'
```

## GET /api/v1/devices/:id/experiments

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/experiments'
```

## POST /api/v1/devices/:id/experiments/:experimentId/events

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"day":"2026-12-04","kind":"exposure"}' 'http://localhost:3001/api/v1/devices/ID/experiments/EXPERIMENT_ID/events'
```

## GET /api/v1/releases

```sh
curl -i -X GET 'http://localhost:3001/api/v1/releases?channel=stable&limit=20'
```

## POST /api/v1/admin/releases

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"version":"7.2.5","channel":"stable","title":{"et":"Mis on uut","en":"What'"'"'s new"},"notes":{"et":["Uuenduse järel saab lugeda lühikesi muudatusteateid."],"en":["Read short release notes after an update."]},"publishedAt":"2026-12-03T08:00:00.000Z"}' 'http://localhost:3001/api/v1/admin/releases'
```

## GET /api/v1/devices/:id/releases

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/releases?version=7.2.5&channel=stable'
```

## POST /api/v1/devices/:id/releases/:releaseId/seen

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"version":"7.2.5","channel":"stable"}' 'http://localhost:3001/api/v1/devices/ID/releases/RELEASE_ID/seen'
```

## GET /api/v1/news/:id/translation

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/ID/translation?language=et'
```

## POST /api/v1/news/translations

```sh
curl -i -X POST -H 'Content-Type: application/json' --data '{"articleIds":["fixture-translation-en","missing-article"],"language":"et"}' 'http://localhost:3001/api/v1/news/translations'
```

## POST /api/v1/devices/:id/translations

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"articleIds":["fixture-translation-en","missing-article"],"language":"et"}' 'http://localhost:3001/api/v1/devices/ID/translations'
```

## GET /api/v1/events/:id/briefing/audio

```sh
curl -i -X GET 'http://localhost:3001/api/v1/events/ID/briefing/audio?lang=et'
```

## GET /api/v1/me/digest/today/audio

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/digest/today/audio?lang=et'
```

## POST /api/v1/devices/:id/narration

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"kind":"digest"}' 'http://localhost:3001/api/v1/devices/ID/narration'
```

## GET /api/v1/narration/audio/:id

```sh
curl -i -X GET 'http://localhost:3001/api/v1/narration/audio/ID'
```

## GET /api/v1/news/stories/:id/coverage

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/stories/ID/coverage'
```

## POST /api/v1/devices/:id/coverage

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"storyId":"STORY_ID"}' 'http://localhost:3001/api/v1/devices/ID/coverage'
```

## GET /api/v1/reference/coverage-regions

```sh
curl -i -X GET 'http://localhost:3001/api/v1/reference/coverage-regions'
```

## GET /api/v1/news/stories/:id/summary

```sh
curl -i -X GET 'http://localhost:3001/api/v1/news/stories/ID/summary'
```

## POST /api/v1/devices/:id/story-summary

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -H "X-Hommik-Generation: $DEVICE_GENERATION" -X POST -H 'Content-Type: application/json' --data '{"storyId":"STORY_ID"}' 'http://localhost:3001/api/v1/devices/ID/story-summary'
```

## GET /api/v1/reference/official-sources

```sh
curl -i -X GET 'http://localhost:3001/api/v1/reference/official-sources'
```

## GET /api/v1/admin/classifiers/status

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/classifiers/status'
```

## GET /api/v1/admin/classifiers/accuracy

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/classifiers/accuracy?kind=category&limit=20'
```

## POST /api/v1/admin/classifiers/retrain

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"mode":"evaluate"}' 'http://localhost:3001/api/v1/admin/classifiers/retrain'
```

## GET /api/v1/me/admin-access

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/admin-access'
```

## GET /api/v1/admin/devices/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/devices/ID'
```

## GET /api/v1/admin/users

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/users?search=USER_EMAIL'
```

## PATCH /api/v1/admin/users/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"disabled":true,"reason":"security"}' 'http://localhost:3001/api/v1/admin/users/ID'
```

## GET /api/v1/admin/data-sources

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/data-sources'
```

## GET /api/v1/admin/job-catalog

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/job-catalog'
```

## POST /api/v1/admin/jobs/:name/runs

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{}' 'http://localhost:3001/api/v1/admin/jobs/NAME/runs'
```

## GET /api/v1/admin/job-requests

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/job-requests'
```

## GET /api/v1/admin/audit-log

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/audit-log'
```

## GET /api/v1/admin/feature-flags/catalog

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/feature-flags/catalog'
```

## GET /api/v1/admin/feature-flags

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/feature-flags'
```

## POST /api/v1/admin/feature-flags

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"key":"device.broadcasts","environment":"development","scopeType":"device","scopeId":"DEVICE_ID","enabled":true,"rolloutPercent":100}' 'http://localhost:3001/api/v1/admin/feature-flags'
```

## PUT /api/v1/admin/feature-flags/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"key":"device.broadcasts","environment":"development","scopeType":"device","scopeId":"DEVICE_ID","enabled":false,"rolloutPercent":100}' 'http://localhost:3001/api/v1/admin/feature-flags/ID'
```

## DELETE /api/v1/admin/feature-flags/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/admin/feature-flags/ID'
```

## POST /api/v1/admin/broadcasts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"target":{"kind":"selected","deviceIds":["DEVICE_ID"]},"text":{"et":"Teade","en":"Notice","ru":"Объявление"},"expiresAt":"2026-12-05T00:00:00Z"}' 'http://localhost:3001/api/v1/admin/broadcasts'
```

## GET /api/v1/admin/broadcasts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/broadcasts'
```

## DELETE /api/v1/admin/broadcasts/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/admin/broadcasts/ID'
```

## GET /api/v1/devices/:id/broadcasts

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/broadcasts'
```

## GET /api/v1/admin/curated-stories

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/curated-stories'
```

## PUT /api/v1/admin/curated-stories/:storyId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"mode":"pin","priority":50,"expiresAt":"2026-12-05T00:00:00Z"}' 'http://localhost:3001/api/v1/admin/curated-stories/STORY_ID'
```

## DELETE /api/v1/admin/curated-stories/:storyId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/admin/curated-stories/STORY_ID'
```

## GET /api/v1/admin/feedback

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/feedback'
```

## PATCH /api/v1/admin/feedback/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"status":"reviewed"}' 'http://localhost:3001/api/v1/admin/feedback/ID'
```

## GET /api/v1/me/devices/:id/log-consents

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/devices/ID/log-consents'
```

## POST /api/v1/me/devices/:id/log-consents

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"durationMinutes":10}' 'http://localhost:3001/api/v1/me/devices/ID/log-consents'
```

## DELETE /api/v1/me/devices/:id/log-consents/:consentId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/devices/ID/log-consents/CONSENT_ID'
```

## POST /api/v1/admin/devices/:id/log-requests

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"consentId":"OWNER_GRANTED_CONSENT_ID"}' 'http://localhost:3001/api/v1/admin/devices/ID/log-requests'
```

## GET /api/v1/admin/devices/:id/log-requests

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/devices/ID/log-requests'
```

## GET /api/v1/admin/devices/:id/log-requests/:requestId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/devices/ID/log-requests/REQUEST_ID'
```

## GET /api/v1/devices/:id/log-requests

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/log-requests'
```

## POST /api/v1/devices/:id/log-requests/:requestId/result

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"status":"completed","reason":null,"records":[]}' 'http://localhost:3001/api/v1/devices/ID/log-requests/REQUEST_ID/result'
```

## GET /api/v1/map/basemap

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/basemap'
```

## GET /api/v1/map/style.json

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/style.json'
```

## GET /api/v1/map/world.pmtiles

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/world.pmtiles'
```

## GET /api/v1/map/tiles/:z/:x/:y.mvt

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/tiles/0/0/0.mvt'
```

## GET /api/v1/transport/status

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/status'
```

## GET /api/v1/transport/airport

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/airport?direction=departures'
```

## GET /api/v1/weather/radar

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather/radar'
```

## GET /api/v1/weather/radar/tiles/:time/:z/:x/:y.png

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather/radar/tiles/TIME/0/0/0.png'
```

## GET /api/v1/weather/nowcast

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather/nowcast?lat=59.437&lon=24.754'
```

## GET /api/v1/weather/nature

```sh
curl -i -X GET 'http://localhost:3001/api/v1/weather/nature?city=tallinn'
```

## GET /api/v1/calendar/holidays

```sh
curl -i -X GET 'http://localhost:3001/api/v1/calendar/holidays?year=2026&language=et'
```

## GET /api/v1/electricity/forecast

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/forecast?days=7'
```

## GET /api/v1/electricity/forecast/accuracy

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/forecast/accuracy'
```

## GET /api/v1/electricity/forecast/summary

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/forecast/summary?language=et&days=7'
```

## GET /api/v1/electricity/forecast/best-days

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/forecast/best-days?hours=3&kwh=6'
```

## GET /api/v1/me/forecast-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/forecast-settings'
```

## PUT /api/v1/me/forecast-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"notifyChanges":true,"minChangeCentsKwh":2,"minChangePercent":25}' 'http://localhost:3001/api/v1/me/forecast-settings'
```

## GET /api/v1/admin/forecast

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/forecast'
```

## GET /api/v1/me/integrations

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations'
```

## GET /api/v1/me/integrations/homeassistant

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/homeassistant'
```

## PUT /api/v1/me/integrations/homeassistant

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"url":"http://192.168.1.2:8123/","transport":"agent","deviceId":"DEVICE_ID","token":"YOUR_LONG_LIVED_HA_TOKEN","indoorTemperatureEntityId":"sensor.living_room_temperature","indoorHumidityEntityId":"sensor.living_room_humidity"}' 'http://localhost:3001/api/v1/me/integrations/homeassistant'
```

## DELETE /api/v1/me/integrations/homeassistant

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/integrations/homeassistant'
```

## GET /api/v1/me/integrations/homeassistant/entities

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/homeassistant/entities'
```

## POST /api/v1/me/integrations/homeassistant/services

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"requestId":"c890f462-88ee-4cb0-97ec-ddd25d2e195e","entityId":"switch.boiler","action":"toggle"}' 'http://localhost:3001/api/v1/me/integrations/homeassistant/services'
```

## GET /api/v1/me/integrations/indoor

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/indoor'
```

## GET /api/v1/me/integrations/shelly

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/shelly'
```

## POST /api/v1/me/integrations/shelly

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"deviceId":"DEVICE_ID","url":"http://192.168.1.50/","name":"Boiler"}' 'http://localhost:3001/api/v1/me/integrations/shelly'
```

## POST /api/v1/me/integrations/shelly/discover

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"deviceId":"DEVICE_ID"}' 'http://localhost:3001/api/v1/me/integrations/shelly/discover'
```

## GET /api/v1/me/integrations/shelly/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/shelly/ID'
```

## DELETE /api/v1/me/integrations/shelly/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/integrations/shelly/ID'
```

## POST /api/v1/me/integrations/shelly/:id/switch

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"requestId":"16c2f727-19f2-4e31-8970-5a5cc2182da5","entityId":"switch:0","action":"off"}' 'http://localhost:3001/api/v1/me/integrations/shelly/ID/switch'
```

## GET /api/v1/me/integrations/actions/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/integrations/actions/ID'
```

## GET /api/v1/me/automations

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/automations'
```

## POST /api/v1/me/automations

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"integrationId":"INTEGRATION_ID","entityId":"switch:0","name":"Boiler","kind":"cheapest_hours","params":{"hours":4,"powerKw":2,"minOnMinutesPerDay":30,"maxRuntimeMinutes":120}}' 'http://localhost:3001/api/v1/me/automations'
```

## GET /api/v1/me/automations/savings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/automations/savings'
```

## GET /api/v1/me/automations/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/automations/ID'
```

## PATCH /api/v1/me/automations/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"name":"Boiler — four cheapest hours","params":{"hours":4}}' 'http://localhost:3001/api/v1/me/automations/ID'
```

## DELETE /api/v1/me/automations/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/automations/ID'
```

## GET /api/v1/me/automations/:id/schedule

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/automations/ID/schedule'
```

## POST /api/v1/me/automations/:id/override

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"mode":"auto"}' 'http://localhost:3001/api/v1/me/automations/ID/override'
```

## GET /api/v1/me/automations/:id/actions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/automations/ID/actions'
```

## GET /api/v1/devices/:id/home

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/home'
```

## POST /api/v1/devices/:id/home/actions

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"integrationId":"INTEGRATION_ID","requestId":"8d9dc9e0-c7bb-4a2d-b1ab-d192a11c9937","entityId":"switch:0","action":"off"}' 'http://localhost:3001/api/v1/devices/ID/home/actions'
```

## POST /api/v1/devices/:id/automations/:ruleId/override

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"mode":"auto"}' 'http://localhost:3001/api/v1/devices/ID/automations/RULE_ID/override'
```

## POST /api/v1/devices/:id/home-commands/claim

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{}' 'http://localhost:3001/api/v1/devices/ID/home-commands/claim'
```

## POST /api/v1/devices/:id/home-commands/:commandId/result

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"claimToken":"CLAIM_UUID","success":false,"errorCode":"HOME_PROVIDER_UNAVAILABLE"}' 'http://localhost:3001/api/v1/devices/ID/home-commands/COMMAND_ID/result'
```

## GET /api/v1/me/calendars/connections

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/calendars/connections'
```

## POST /api/v1/me/calendars/ics

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"name":"My calendar","url":"https://YOUR_CALENDAR_HOST/private.ics","color":"#10B981","displayOnDevices":false}' 'http://localhost:3001/api/v1/me/calendars/ics'
```

## POST /api/v1/me/calendars/oauth/:provider/start

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"name":"My calendar","color":"#3B82F6"}' 'http://localhost:3001/api/v1/me/calendars/oauth/google/start'
```

## POST /api/v1/me/calendars/oauth/:provider/complete

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"code":"PROVIDER_CODE","state":"64_HEX_CHAR_STATE_FROM_START"}' 'http://localhost:3001/api/v1/me/calendars/oauth/google/complete'
```

## PATCH /api/v1/me/calendars/connections/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"householdId":null,"displayOnDevices":true}' 'http://localhost:3001/api/v1/me/calendars/connections/ID'
```

## DELETE /api/v1/me/calendars/connections/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/calendars/connections/ID'
```

## GET /api/v1/me/agenda

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/agenda?date=2026-12-01&days=7'
```

## POST /api/v1/me/calendars/connections/:id/events

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"requestId":"1a009450-e0ed-45fd-b5c6-bc36cc3231ea","title":"Meeting","from":"2026-12-02T10:00:00Z","to":"2026-12-02T11:00:00Z"}' 'http://localhost:3001/api/v1/me/calendars/connections/ID/events'
```

## GET /api/v1/me/households

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/households'
```

## POST /api/v1/me/households

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"name":"Our household"}' 'http://localhost:3001/api/v1/me/households'
```

## GET /api/v1/households/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/households/ID'
```

## PATCH /api/v1/households/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"name":"Our home"}' 'http://localhost:3001/api/v1/households/ID'
```

## DELETE /api/v1/households/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID'
```

## POST /api/v1/households/:id/transfer

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"userId":"VERIFIED_MEMBER_ID"}' 'http://localhost:3001/api/v1/households/ID/transfer'
```

## GET /api/v1/households/:id/invites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/households/ID/invites'
```

## POST /api/v1/households/:id/invites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"email":"invited@example.com"}' 'http://localhost:3001/api/v1/households/ID/invites'
```

## DELETE /api/v1/households/:id/invites/:inviteId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/invites/INVITE_ID'
```

## POST /api/v1/me/household-invites/accept

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"token":"64_HEX_CHAR_TOKEN_FROM_EMAIL"}' 'http://localhost:3001/api/v1/me/household-invites/accept'
```

## DELETE /api/v1/households/:id/members/:userId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/members/USER_ID'
```

## PUT /api/v1/households/:id/devices/:deviceId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{}' 'http://localhost:3001/api/v1/households/ID/devices/DEVICE_ID'
```

## DELETE /api/v1/households/:id/devices/:deviceId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/devices/DEVICE_ID'
```

## GET /api/v1/households/:id/space

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/households/ID/space'
```

## POST /api/v1/households/:id/lists

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"name":"Shopping","kind":"shopping"}' 'http://localhost:3001/api/v1/households/ID/lists'
```

## PATCH /api/v1/households/:id/lists/:listId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"name":"Groceries","version":1}' 'http://localhost:3001/api/v1/households/ID/lists/LIST_ID'
```

## DELETE /api/v1/households/:id/lists/:listId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/lists/LIST_ID'
```

## POST /api/v1/households/:id/lists/:listId/items

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"text":"Milk","quantity":"2 l"}' 'http://localhost:3001/api/v1/households/ID/lists/LIST_ID/items'
```

## PATCH /api/v1/households/:id/lists/:listId/items/:itemId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"done":true,"version":1}' 'http://localhost:3001/api/v1/households/ID/lists/LIST_ID/items/ITEM_ID'
```

## DELETE /api/v1/households/:id/lists/:listId/items/:itemId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/lists/LIST_ID/items/ITEM_ID'
```

## POST /api/v1/households/:id/notes

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"text":"Walk the dog","pinned":true}' 'http://localhost:3001/api/v1/households/ID/notes'
```

## PATCH /api/v1/households/:id/notes/:noteId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"text":"Dog has been walked","version":1}' 'http://localhost:3001/api/v1/households/ID/notes/NOTE_ID'
```

## DELETE /api/v1/households/:id/notes/:noteId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/notes/NOTE_ID'
```

## POST /api/v1/households/:id/reminders

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"title":"Water plants","schedule":{"startDate":"2026-12-01","time":"08:00","timezone":"Europe/Tallinn","repeat":"weekly","weekdays":[1,5],"monthDay":null}}' 'http://localhost:3001/api/v1/households/ID/reminders'
```

## PATCH /api/v1/households/:id/reminders/:reminderId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"enabled":false,"version":1}' 'http://localhost:3001/api/v1/households/ID/reminders/REMINDER_ID'
```

## DELETE /api/v1/households/:id/reminders/:reminderId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/households/ID/reminders/REMINDER_ID'
```

## POST /api/v1/households/:id/notices/:noticeId/read

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{}' 'http://localhost:3001/api/v1/households/ID/notices/NOTICE_ID/read'
```

## GET /api/v1/parcels/carriers

```sh
curl -i -X GET 'http://localhost:3001/api/v1/parcels/carriers'
```

## GET /api/v1/me/parcels

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/parcels'
```

## POST /api/v1/me/parcels

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"carrier":"omniva","label":"Order","trackingCode":"YOUR_TRACKING_CODE"}' 'http://localhost:3001/api/v1/me/parcels'
```

## DELETE /api/v1/me/parcels/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/parcels/ID'
```

## GET /api/v1/devices/:id/household

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/household'
```

## GET /api/v1/devices/:id/agenda

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/agenda?date=2026-12-01&days=1'
```

## POST /api/v1/devices/:id/household/actions

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"kind":"item.update","listId":"LIST_ID","itemId":"ITEM_ID","version":1,"done":true}' 'http://localhost:3001/api/v1/devices/ID/household/actions'
```

## GET /api/v1/admin/status

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/status'
```

## GET /api/v1/admin/dead-letters

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/dead-letters'
```

## POST /api/v1/devices/:id/setup-session

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST 'http://localhost:3001/api/v1/devices/ID/setup-session'
```

## GET /api/v1/setup/:token

```sh
curl -i -X GET 'http://localhost:3001/api/v1/setup/TOKEN'
```

## POST /api/v1/setup/by-code

```sh
curl -i -X POST 'http://localhost:3001/api/v1/setup/by-code'
```

## POST /api/v1/setup/claim

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/setup/claim'
```

## POST /api/v1/devices/:id/setup-credential

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST 'http://localhost:3001/api/v1/devices/ID/setup-credential'
```

## GET /api/v1/devices/:id/remote-qr

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/remote-qr'
```

## GET /api/v1/r/:token

```sh
curl -i -X GET 'http://localhost:3001/api/v1/r/TOKEN'
```

## GET /api/v1/remote/:deviceId

```sh
curl -i -X GET 'http://localhost:3001/api/v1/remote/DEVICE_ID'
```

## PATCH /api/v1/remote/:deviceId/profile

```sh
curl -i -X PATCH 'http://localhost:3001/api/v1/remote/DEVICE_ID/profile'
```

## POST /api/v1/remote/:deviceId/undo

```sh
curl -i -X POST 'http://localhost:3001/api/v1/remote/DEVICE_ID/undo'
```

## POST /api/v1/devices/:id/now-showing

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST 'http://localhost:3001/api/v1/devices/ID/now-showing'
```

## GET /api/v1/me/devices/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/devices/ID'
```

## POST /api/v1/me/devices/:id/history/:changeId/restore

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/devices/ID/history/CHANGE_ID/restore'
```

## POST /api/v1/me/devices/:id/commands/:command

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/devices/ID/commands/COMMAND'
```

## GET /api/v1/me/devices/:id/commands/:actionId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/devices/ID/commands/ACTION_ID'
```

## POST /api/v1/me/devices/:id/rotation/:trialId/confirm

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/devices/ID/rotation/TRIAL_ID/confirm'
```

## POST /api/v1/devices/:id/rotation/:trialId/ack

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST 'http://localhost:3001/api/v1/devices/ID/rotation/TRIAL_ID/ack'
```

## GET /api/v1/time

```sh
curl -i -X GET 'http://localhost:3001/api/v1/time'
```

## GET /api/v1/me/clock-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/clock-settings'
```

## PUT /api/v1/me/clock-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/me/clock-settings'
```

## POST /api/v1/me/calendars

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/calendars'
```

## GET /api/v1/me/calendars/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/calendars/ID'
```

## PATCH /api/v1/me/calendars/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH 'http://localhost:3001/api/v1/me/calendars/ID'
```

## DELETE /api/v1/me/calendars/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/calendars/ID'
```

## POST /api/v1/me/calendars/:id/test

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/calendars/ID/test'
```

## GET /api/v1/me/agenda/next

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/agenda/next'
```

## GET /api/v1/me/calendars/oauth/google/callback

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/calendars/oauth/google/callback'
```

## GET /api/v1/map/estonia

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/estonia'
```

## GET /api/v1/map/estonia.pmtiles

```sh
curl -i -X GET 'http://localhost:3001/api/v1/map/estonia.pmtiles'
```

## GET /api/v1/geo/search

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/geo/search'
```

## GET /api/v1/geo/reverse

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/geo/reverse'
```

## GET /api/v1/remote/:deviceId/geo/search

```sh
curl -i -X GET 'http://localhost:3001/api/v1/remote/DEVICE_ID/geo/search'
```

## GET /api/v1/transport/stops/viewport

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/stops/viewport'
```

## GET /api/v1/transport/stops/:id

```sh
curl -i -X GET 'http://localhost:3001/api/v1/transport/stops/ID'
```

## GET /api/v1/me/transport/favourites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/transport/favourites'
```

## PUT /api/v1/me/transport/favourites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/me/transport/favourites'
```

## POST /api/v1/onboarding/drafts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/onboarding/drafts'
```

## POST /api/v1/setup/draft

```sh
curl -i -X POST 'http://localhost:3001/api/v1/setup/draft'
```

## PUT /api/v1/onboarding/drafts/:id/steps/:step

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/onboarding/drafts/ID/steps/STEP'
```

## GET /api/v1/onboarding/drafts/:id/preview

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding/drafts/ID/preview'
```

## GET /api/v1/onboarding/drafts/:id/geo/search

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding/drafts/ID/geo/search'
```

## GET /api/v1/onboarding/drafts/:id/geo/reverse

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding/drafts/ID/geo/reverse'
```

## GET /api/v1/onboarding/drafts/:id/transport/favourites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding/drafts/ID/transport/favourites'
```

## PUT /api/v1/onboarding/drafts/:id/transport/favourites

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT 'http://localhost:3001/api/v1/onboarding/drafts/ID/transport/favourites'
```

## POST /api/v1/onboarding/drafts/:id/calendars/test

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/onboarding/drafts/ID/calendars/test'
```

## GET /api/v1/me/setup/next

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/setup/next'
```

## GET /api/v1/admin/onboarding/funnel

```sh
curl -i -X GET 'http://localhost:3001/api/v1/admin/onboarding/funnel'
```

## GET /api/v1/display/map/:id

```sh
curl -i -X GET 'http://localhost:3001/api/v1/display/map/ID'
```

## GET /api/v1/display/image/:key/:variant

```sh
curl -i -X GET 'http://localhost:3001/api/v1/display/image/WEBP_SHA256/VARIANT'
```

## GET /api/v1/admin/stats/storage

```sh
curl -i -X GET 'http://localhost:3001/api/v1/admin/stats/storage'
```

## POST /api/v1/devices/register

```sh
curl -i -X POST -H 'Content-Type: application/json' --data '{"hardwareSerial":"YOUR_HARDWARE_SERIAL","appVersion":"7.0.0","osVersion":"Raspberry Pi OS Trixie"}' 'http://localhost:3001/api/v1/devices/register'
```

## POST /api/v1/devices/pairing-code

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST 'http://localhost:3001/api/v1/devices/pairing-code'
```

## POST /api/v1/devices/pair

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"code":"K7Q-4MP"}' 'http://localhost:3001/api/v1/devices/pair'
```

## GET /api/v1/devices/:id/status

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/status'
```

## GET /api/v1/me/devices

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/devices'
```

## PATCH /api/v1/me/devices/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"name":"Köögi Hommik","room":"Köök"}' 'http://localhost:3001/api/v1/me/devices/ID'
```

## DELETE /api/v1/me/devices/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/devices/ID'
```

## GET /api/v1/devices/:id/display-settings

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/display-settings'
```

## PUT /api/v1/devices/:id/display-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"dayBrightness":80,"nightMode":{"brightness":10}}' 'http://localhost:3001/api/v1/devices/ID/display-settings'
```

## GET /api/v1/devices/:id/feed

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/feed'
```

## POST /api/v1/devices/:id/events

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"events":[{"id":"UNIQUE_EVENT_ID","type":"scene.shown","sceneId":"SCENE_ID","occurredAt":"2026-12-01T08:00:00Z"}]}' 'http://localhost:3001/api/v1/devices/ID/events'
```

## POST /api/v1/devices/:id/heartbeat

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"appVersion":"7.0.0","osVersion":"Raspberry Pi OS Trixie","uptimeSec":3600,"cpuTempC":48,"freeDiskBytes":8000000000,"wifiSignalDbm":-52,"currentScene":null,"lastError":null}' 'http://localhost:3001/api/v1/devices/ID/heartbeat'
```

## GET /api/v1/admin/devices

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/devices?paired=true&online=true'
```

## POST /api/v1/devices/:id/actions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"type":"identify"}' 'http://localhost:3001/api/v1/devices/ID/actions'
```

## GET /api/v1/devices/:id/actions

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/actions'
```

## POST /api/v1/devices/:id/actions/:actionId/ack

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X POST -H 'Content-Type: application/json' --data '{"status":"completed"}' 'http://localhost:3001/api/v1/devices/ID/actions/ACTION_ID/ack'
```

## GET /api/v1/devices/:id/update

```sh
curl -i -H "Authorization: Bearer $DEVICE_TOKEN" -X GET 'http://localhost:3001/api/v1/devices/ID/update?version=7.0.0&channel=stable'
```

## POST /api/v1/admin/device-releases

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"version":"7.0.1","channel":"stable","downloadUrl":"https://YOUR_APPROVED_UPDATE_HOST/hommik-7.0.1.tar.gz","sha256":"REPLACE_WITH_64_CHARACTER_SHA256","sizeBytes":1048576,"rolloutPercent":0}' 'http://localhost:3001/api/v1/admin/device-releases'
```

## GET /api/v1/admin/device-releases

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/device-releases'
```

## PATCH /api/v1/admin/device-releases/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"rolloutPercent":10}' 'http://localhost:3001/api/v1/admin/device-releases/ID'
```

## GET /api/v1/media/:key.webp

```sh
curl -i -X GET 'http://localhost:3001/api/v1/media/WEBP_SHA256.webp'
```

## GET /api/v1/s/:code

```sh
curl -i -X GET 'http://localhost:3001/api/v1/s/SHORT_CODE'
```

## GET /api/v1/catalog/i18n

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/i18n'
```

## POST /api/v1/auth/verify-email

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"token":"EMAIL_TOKEN"}' 'http://localhost:3001/api/v1/auth/verify-email'
```

## POST /api/v1/auth/resend-verification

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com"}' 'http://localhost:3001/api/v1/auth/resend-verification'
```

## POST /api/v1/auth/forgot

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com"}' 'http://localhost:3001/api/v1/auth/forgot'
```

## POST /api/v1/auth/reset

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"token":"RESET_TOKEN","password":"River-7!Cedar_Moss_39"}' 'http://localhost:3001/api/v1/auth/reset'
```

## GET /api/v1/onboarding

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/onboarding'
```

## PUT /api/v1/onboarding/steps/:stepId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"data":{"language":"et","theme":"dark"}}' 'http://localhost:3001/api/v1/onboarding/steps/display'
```

## POST /api/v1/onboarding/complete

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/onboarding/complete'
```

## POST /api/v1/onboarding/skip

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/onboarding/skip'
```

## POST /api/v1/onboarding/preview

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"preferences":{"news":{"regionBalance":60}}}' 'http://localhost:3001/api/v1/onboarding/preview'
```

## GET /api/v1/catalog/features

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/features'
```

## GET /api/v1/catalog/news

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/news'
```

## GET /api/v1/catalog/markets/presets

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/markets/presets'
```

## GET /api/v1/catalog/energy

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/energy'
```

## GET /api/v1/catalog/map

```sh
curl -i -X GET 'http://localhost:3001/api/v1/catalog/map'
```

## GET /api/v1/cities/nearest

```sh
curl -i -X GET 'http://localhost:3001/api/v1/cities/nearest?lat=59.437&lon=24.7536'
```

## GET /api/v1/me/export

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/export'
```

## DELETE /api/v1/me

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE -H 'Content-Type: application/json' --data '{"password":"a-private-password-123"}' 'http://localhost:3001/api/v1/me'
```

## GET /api/v1/presets

```sh
curl -i -X GET 'http://localhost:3001/api/v1/presets'
```

## GET /api/v1/chokepoints

```sh
curl -i -X GET 'http://localhost:3001/api/v1/chokepoints'
```

## GET /api/v1/me/energy-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/energy-settings'
```

## PUT /api/v1/me/energy-settings

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"operator":"elektrilevi","package":"vork-2","fuseAmps":25,"monthlyConsumptionKwh":250}' 'http://localhost:3001/api/v1/me/energy-settings'
```

## GET /api/v1/electricity/tariffs

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/tariffs'
```

## POST /api/v1/admin/tariffs/components

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"code":"renewable","name_et":"Taastuvenergia tasu","name_en":"Renewable energy fee","unit":"c/kWh","valueExVat":0.84,"validFrom":"2025-12-31T22:00:00Z","validTo":"2026-12-31T22:00:00Z","sourceUrl":"https://www.elering.ee/taastuvenergia-tasu"}' 'http://localhost:3001/api/v1/admin/tariffs/components'
```

## POST /api/v1/admin/tariffs/network

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"operator":"elektrilevi","operatorName":"Elektrilevi","package":"vork-2","packageName":"Võrk 2","dayRate":6.07,"nightRate":3.51,"peakRate":null,"weekendPeakRate":null,"monthlyFee":[{"phaseCount":3,"fromAmps":25,"toAmps":25,"fixedEur":9.83,"perAmpEur":0}],"rules":{"timezone":"Europe/Tallinn","day":[{"months":[1,2,3,4,5,6,7,8,9,10,11,12],"weekdays":[1,2,3,4,5],"from":"07:00","to":"22:00","clock":"local","holidays":false}],"peak":[],"weekendPeak":[]},"validFrom":"2026-05-31T21:00:00Z","validTo":null,"sourceUrl":"https://www.elektrilevi.ee/et/hinnakirjad","approvedSourceUrl":"https://www.konkurentsiamet.ee/"}' 'http://localhost:3001/api/v1/admin/tariffs/network'
```

## GET /api/v1/electricity/monthly-estimate

```sh
curl -i -X GET 'http://localhost:3001/api/v1/electricity/monthly-estimate'
```

## GET /api/v1/layers

```sh
curl -i -X GET 'http://localhost:3001/api/v1/layers'
```

## GET /api/v1/layers/:id

```sh
curl -i -X GET 'http://localhost:3001/api/v1/layers/earthquakes?bbox=20,53,32,66&zoom=5'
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

## GET /api/v1/signals/macro

```sh
curl -i -X GET 'http://localhost:3001/api/v1/signals/macro?region=ee'
```

## GET /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/alert-rules'
```

## POST /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"type":"layer","params":{"layer":"earthquakes","bbox":[20,53,32,66]},"minSeverity":60}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## PUT /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"id":"RULE_ID","enabled":false}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## DELETE /api/v1/me/alert-rules

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE -H 'Content-Type: application/json' --data '{"id":"RULE_ID"}' 'http://localhost:3001/api/v1/me/alert-rules'
```

## PUT /api/v1/me/alert-rules/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"enabled":true}' 'http://localhost:3001/api/v1/me/alert-rules/ID'
```

## DELETE /api/v1/me/alert-rules/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/alert-rules/ID'
```

## POST /api/v1/me/notifications/:id/read

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/me/notifications/ID/read'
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
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/feeds'
```

## GET /api/v1/me/news-filters

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/news-filters'
```

## POST /api/v1/me/news-filters

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"kind":"keyword","value":"horoskoop"}' 'http://localhost:3001/api/v1/me/news-filters'
```

## DELETE /api/v1/me/news-filters/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/news-filters/ID'
```

## GET /api/v1/dashboard

```sh
curl -i -X GET 'http://localhost:3001/api/v1/dashboard'
```

## GET /api/v1/health

```sh
curl -i -X GET 'http://localhost:3001/api/v1/health'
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
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com","password":"a-private-password-123","displayName":"Mari"}' 'http://localhost:3001/api/v1/auth/register'
```

## POST /api/v1/auth/login

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"email":"new.person@example.com","password":"a-private-password-123"}' 'http://localhost:3001/api/v1/auth/login'
```

## POST /api/v1/auth/logout

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST 'http://localhost:3001/api/v1/auth/logout'
```

## GET /api/v1/auth/me

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/auth/me'
```

## GET /api/v1/me/preferences

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/preferences'
```

## PUT /api/v1/me/preferences

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"language":"et","readingHistoryEnabled":true,"digestEmailEnabled":false,"layout":["electricity","news","weather"]}' 'http://localhost:3001/api/v1/me/preferences'
```

## GET /api/v1/me/saved

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/saved'
```

## POST /api/v1/me/saved

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/saved'
```

## DELETE /api/v1/me/saved/:articleId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/saved/ARTICLE_ID'
```

## GET /api/v1/me/alerts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/alerts'
```

## POST /api/v1/me/alerts

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"thresholdCentsKwhWithVat":5,"enabled":true}' 'http://localhost:3001/api/v1/me/alerts'
```

## DELETE /api/v1/me/alerts/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/alerts/ID'
```

## GET /api/v1/me/notifications

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/notifications'
```

## PATCH /api/v1/me/notifications/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PATCH -H 'Content-Type: application/json' --data '{"read":true}' 'http://localhost:3001/api/v1/me/notifications/ID'
```

## POST /api/v1/me/push-subscriptions

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"endpoint":"https://fcm.googleapis.com/fcm/send/REAL_BROWSER_ENDPOINT","keys":{"p256dh":"REAL_BROWSER_P256DH_KEY","auth":"REAL_BROWSER_AUTH_KEY"}}' 'http://localhost:3001/api/v1/me/push-subscriptions'
```

## DELETE /api/v1/me/push-subscriptions/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/push-subscriptions/ID'
```

## GET /api/v1/me/portfolio

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/portfolio'
```

## POST /api/v1/me/portfolio

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"symbol":"AAPL","quantity":2,"buyPrice":150,"currency":"USD","boughtAt":"2026-01-05"}' 'http://localhost:3001/api/v1/me/portfolio'
```

## PUT /api/v1/me/portfolio/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X PUT -H 'Content-Type: application/json' --data '{"quantity":3}' 'http://localhost:3001/api/v1/me/portfolio/ID'
```

## DELETE /api/v1/me/portfolio/:id

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/portfolio/ID'
```

## GET /api/v1/me/stops

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/stops'
```

## POST /api/v1/me/stops

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"stopId":"1627"}' 'http://localhost:3001/api/v1/me/stops'
```

## DELETE /api/v1/me/stops/:stopId

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/stops/1627'
```

## GET /api/v1/me/digest/today

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/digest/today'
```

## POST /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X POST -H 'Content-Type: application/json' --data '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/history'
```

## GET /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/history'
```

## DELETE /api/v1/me/history

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X DELETE 'http://localhost:3001/api/v1/me/history'
```

## GET /api/v1/me/recommendations

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/me/recommendations'
```

## GET /api/v1/admin/jobs

```sh
curl -i -b cookies.txt -c cookies.txt -H "Origin: http://localhost:5173" -X GET 'http://localhost:3001/api/v1/admin/jobs?name=news&status=failed'
```

## GET /health

```sh
curl -i 'http://localhost:3001/health'
```

## GET /live

```sh
curl -i 'http://localhost:3001/live'
```

## GET /ready

```sh
curl -i 'http://localhost:3001/ready'
```

## GET /health/ready

```sh
curl -i 'http://localhost:3001/health/ready'
```

## GET /api/openapi.json

```sh
curl -i 'http://localhost:3001/api/openapi.json'
```

## GET /api/docs/

```sh
curl -i 'http://localhost:3001/api/docs/'
```

## GET /metrics

```sh
curl -i -H "Authorization: Bearer $METRICS_TOKEN" 'http://localhost:3001/metrics'
```
