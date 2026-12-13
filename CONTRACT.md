# Hommik API contract v47

## Storage and delivery budgets (v47)

`GET /admin/stats/storage` requires an administrator session and returns `{ measuredAt, files, postgres, weeklyGrowth }`. `files` is `{ worldPmtilesBytes, estoniaPmtilesBytes, gtfsZipDiskBytes, gtfsSourceZipBytes, imageCacheBytes }`. Counts are bytes. A missing archive is zero. `gtfsSourceZipBytes` is null until a successful national import records its download size. The import keeps no raw ZIP on disk. `postgres` is `{ totalBytes, tables: { name, bytes, weeklyGrowthBytes }[] }`. Table sizes include indexes and TOAST. `weeklyGrowth` is `{ baselineAt, postgresBytes, filesBytes, imageCacheBytes }`, with nullable fields until a daily sample from at least seven days earlier exists. Individual table growth is null when that table had no baseline.

Device feeds include `cacheBudgetMb: 500` for the Pi. `scenes` contains one ordered cycle. Loop it locally until `validUntil`. Images are delivered by URL. The gzip budgets on the demo are 80,000 bytes for `/screen`, 60,000 bytes for `/devices/:id/feed`, 20,000 bytes for agenda, and 40,000 bytes for `/remote/:deviceId`. The publisher image cache evicts least-recently-used assets above 5 GB by default and removes age-expired variants. Calendar history is capped at seven days behind and 60 days ahead. Hourly cleanup expires setup and remote records, and retains 30 days of QR changes. [Storage fixture](backend/src/mocks/data/v47-storage.json)

New feeds include `displayOptions: { theme: "light"|"dark"|"system", heatmaps: { baltic: boolean, us: boolean, eu: boolean } }`. This contains the selected display's preferences. Apply changes at the next scene boundary.

## Display transitions and incremental delivery (v46)

`GET /devices/:id/feed` adds `feedVersion` (the plan UUID), `performanceMode` (`full` or `lite`), and the scene fields below. The response has an ETag and accepts `If-None-Match`. `?since=<feedVersion>` for a known plan of the same display and ownership generation returns the normal feed envelope with `scenes` reduced to additions and changes, and `delta: { fromVersion, removedSceneIds, sceneOrder }`. Apply it to that version and order by `sceneOrder`. A missing or unknown base returns a full response without `delta`. `feed.updated` over the authenticated display stream is `{ feedVersion }`.

Each new scene carries `{ dwellMs, images, imageQuality, textLength, transitionGroup, phoneUrl }`. `dwellMs` is 10,000–20,000, adjusted by reading time and the per-device speed. `images` contains `{ url, format: "avif"|"webp", width, height, bytes, dominantColor, blurhash }` per supported size (720×1280, 1080×1920, 1280×800 and 1920×1080). Variants are at most 150,000 bytes. `imageQuality` is `good|low|none`, `textLength` is `short|medium|long`, `transitionGroup` is a scene group string and `phoneUrl` is an absolute URL or null. Use the scene boundary for content updates. News data no longer generates per-scene short links. `shortUrl` remains readable in existing stored plans.

`GET /screen` adds `rotation`, an array of `{ id, type, ...sceneFields }` referring to the existing news and map event entries. `POST /devices/:id/heartbeat` accepts optional `transitionFrameP95Ms` (0–10,000 ms) and `droppedFramePercent` (0–100), both nullable. Device health in the admin API carries those samples. Auto performance goes to `lite` if the weighted daily dropped-frame average exceeds 5%. Explicit owner settings win.

| Request | Input | Success |
| --- | --- | --- |
| GET `/display/map/:id` | Existing event ID, authenticated account or paired display | `image/png`, cached raster world map with an event marker |
| GET `/display/image/:key/:variant` | SHA-256 key and `<width>x<height>.<avif|webp>`, authenticated account or paired display | `image/avif` or `image/webp` |

Only ingestion prepares publisher images. Missing and low-quality images have an empty `images` array. Use the text layout for them. The world raster uses public-domain Natural Earth boundaries. [Display fixtures](backend/src/mocks/data/v46-display-scenes.json) [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)

## Interactive registration and linked wall previews (v45)

Drafts use a UUID `id` and random 64-hex `X-Hommik-Draft-Token`. Send the credential in the header. Draft endpoints return `Cache-Control: no-store`; an expired, consumed, mismatched or unknown draft returns `404 DRAFT_NOT_FOUND`. Drafts expire 24 hours after creation and only authorize preview operations.

| Request | Input | Success |
| --- | --- | --- |
| POST `/onboarding/drafts` | `{}` | 201 `{ draftId, draftToken }` |
| POST `/setup/draft` | `{}` and existing setup-phone cookie | 201 `{ draftId, draftToken }` linked to the active display |
| PUT `/onboarding/drafts/:id/steps/:step` | `DraftStepChange` | `{ step, status, revision, updatedAt }` |
| GET `/onboarding/drafts/:id/preview?layout=portrait\|landscape` | Draft token or bearer credential for the draft's linked, unpaired device | `{ layout, revision, city: City, theme, weather: WeatherData|null, electricity: FinalSlot|null, departures: TransportDepartures|null, agenda: AgendaEvent[], news: Article[], updatedAt, stale }` |
| GET `/onboarding/drafts/:id/geo/search?q=` | Draft token and the v44 query | v44 grouped geocoding response |
| GET `/onboarding/drafts/:id/geo/reverse?lat=&lon=` | Draft token and the v44 query | v44 reverse geocoding response |
| GET `/onboarding/drafts/:id/transport/favourites` | Draft token | v44 ordered `favourites` response |
| PUT `/onboarding/drafts/:id/transport/favourites` | Draft token and the v44 `favourites` body | v44 ordered `favourites` response |
| POST `/onboarding/drafts/:id/calendars/test` | Draft token, `{ url, name, wallPrivacy? }`, HTTPS or webcal ICS link | `{ items: AgendaEvent[], available, updatedAt, stale }` with at most five upcoming events |
| GET `/me/setup/next` | Account cookie | `{ action: "verify_email" \| "connect_display" \| "complete", path: string|null }` |
| GET `/admin/onboarding/funnel` | Administrator | `{ steps: { step, started, completed, skipped, totalDurationMs }[] }` |
| POST `/auth/register` | Existing body plus optional `draftToken` | Existing 201 receipt. A consumed draft completes onboarding and redirects to `/`. |
| POST `/auth/login` | Existing body plus optional `draftToken` | Existing 200 receipt. A valid linked draft pairs the display to the authenticated account. |

`DraftStepChange` is `{ action: "started" | "skipped" }` or `{ action: "completed", data }`. The `step` path determines the exact `data` fields. `location` uses `{ cityId, homeAddress?, addressStorageConsent? }`, `news` uses `{ sources, categories, regionBalance? }`, `energy` uses the full v5 `EnergySettings` with optional `paysForElectricity`, `transport` uses the v44 ordered favourites object, and `display` uses `{ theme, language, panels? }`. `calendar` uses `{}` after successfully testing an ICS link. A skipped step clears its answers. Explicit address consent is required to store a home address.

`setup.progress` carries the existing `deviceId`, `generation`, `updatedAt` and `step`. Its two new step values are `draft_created` and `draft_updated`, with `draftId` required for those values. The phone polls the preview for its own draft and the wall refreshes when its targeted event arrives. The wall is limited to one preview request per second and sees only calendar fields allowed by `wallPrivacy`. The phone preview may show the full tested calendar. Display pairing after registration waits for email verification. Linked drafts bind to the current setup phone and boot, and a pending claim cannot replace a display already claimed by somebody else.

Preview sections use real source data with explicit null or empty states on unavailability. Published final prices reflect the selected network tariff. Registration persists completed answers, favourite filters and tested calendar credentials with the account in one transaction. The funnel records aggregate started, completed, skipped and elapsed time by step. Optional sign-in through OpenID Connect is deferred. [Request and response fixtures](backend/src/mocks/data/v45-registration-drafts.json)

## Estonia stop picker (v44)

| Method and path | Request | Success |
|---|---|---|
| GET `/map/estonia` | Public | `{ id: "estonia-osm", format: "pmtiles", url, bounds, minZoom, maxZoom, bytes: integer|null, sha256: string|null, available, attribution, licenseUrl, updatedAt, stale }` |
| GET `/map/estonia.pmtiles` | Public. Optional `v` checksum from the metadata. Accepts HTTP byte ranges. | PMTiles bytes, with 206 and Content-Range for valid range requests |
| GET `/geo/search?q=` | Signed-in account, 4–120 characters | `{ addresses: AddressHit[], places: AddressHit[], stops: Stop[], addressAvailable, attribution: Attribution|null, updatedAt, stale }` |
| GET `/geo/reverse?lat=&lon=` | Signed-in account, WGS84 | `{ address: AddressHit|null, available, attribution: Attribution, updatedAt, stale }` |
| GET `/remote/:deviceId/geo/search?q=` | Device-scoped remote cookie | Same search shape. View sessions receive stops only. |
| GET `/transport/stops/viewport?bbox=&zoom=` | Account or paired device. Bbox `west,south,east,north`, zoom 0–22. | `{ type: "FeatureCollection", bbox, features, truncated, updatedAt, stale }` |
| GET `/transport/stops/:id` | Account or paired device | `{ stop: Stop, lines: StopLine[], walking: WalkingEstimate|null, updatedAt, stale }` |
| GET/PUT `/me/transport/favourites` | Signed-in account. PUT `{ favourites: StopFavourite[] }`. | `{ favourites: StopFavourite[] }` |

`AddressHit = { id, label, lat, lon, municipality: string|null }`. `Attribution = { name, licenseUrl }`. `Stop = { id, name, code: string|null, lat, lon }`. A viewport feature uses `{ type: "Feature", id, geometry: { type: "Point", coordinates: [lon,lat] }, properties }`. Properties are `{ kind: "cluster", count }` or `{ kind: "stop", stopId, name, code }`. Zooms below 14 cluster the active GTFS stops. Results contain at most 500 features.

`StopLine = { id, label, mode, destinations: string[], directions: { id, label, bearingDegrees: number|null }[], departures: TransportDeparture[] }`. Each line contains its next three departures. Unknown bearings are null. A walking estimate uses the consented home position of the signed-in account. It is absent from device-token and anonymous remote responses. Walking distance is the straight-line distance multiplied by 1.3, at 4.8 km/h, with 20% added when snow or ice is expected.

`StopFavourite = { stopId, lineId?: string, direction?: 0|1 }`. The ordered account collection supports up to 25 distinct stops. Edit a single display through `profile.transport.favourites`. Draft variants are part of the registration draft contract.

The Estonia map uses a local OpenStreetMap vector PMTiles extract from Protomaps. Show **© OpenStreetMap contributors** with an ODbL link. Maa- ja Ruumiamet's WMTS is a working raster alternative that requires dated attribution and a server proxy. The Estonia archive was selected for local vector styling and range delivery. [Protomaps downloads](https://docs.protomaps.com/basemaps/downloads) [OSM licence](https://www.openstreetmap.org/copyright) [MaRu map terms](https://geoportaal.maaruum.ee/est/Teenused/Avalik-WMS-teenus/Kasutamise-tingimused-p24.html)

Address search uses the public In-ADS Gazetteer. Start typing-based queries after four characters and a 500 ms pause. Send explicit searches and map reverse lookups through this backend, and display the returned attribution. Normal requests are limited to two upstream calls per second or fewer. Search/results use a short cache. The existing national GTFS archive is served by the Peatus timetable provider and includes rail stops. The [stop picker fixtures](backend/src/mocks/data/v44-stop-picker.json) show the grouped and spatial response shapes. [In-ADS terms](https://geoportaal.maaruum.ee/docs/aadress/In-ADS_terms_of_use.pdf) [In-ADS documentation](https://geoportaal.maaruum.ee/eng/services/in-ads-p660.html)

## Calendar connections and agenda (v43)

| Method and path | Request | Success |
|---|---|---|
| POST `/me/calendars` | `{ source: "ics", url, name, color, householdId?, displayOnDevices?, wallPrivacy?, enabled? }` or the same settings with `source: "google"` | 201 `{ kind: "connected", connection, updatedAt, stale }` or `{ kind: "authorization", authorizationUrl, stateExpiresAt, updatedAt, stale }` |
| GET `/me/calendars/:id` | Signed-in connection owner | `{ connection, updatedAt, stale }` |
| PATCH `/me/calendars/:id` | Signed-in connection owner. Partial `{ name, color, householdId, displayOnDevices, wallPrivacy, enabled }` | `{ connection, updatedAt, stale }` |
| DELETE `/me/calendars/:id` | Signed-in connection owner | 204 |
| POST `/me/calendars/:id/test` | Signed-in connection owner. `{}`. | `{ items: AgendaEvent[], available, updatedAt, stale }`, at most five |
| GET `/me/agenda` | Signed-in account. Existing `date`/`days` or optional `from`/`to` dates, with an exclusive `to`. Optional `members` is a comma-separated list of visible account IDs. | Existing `Agenda` |
| GET `/me/agenda/next` | Signed-in account | `{ event: AgendaEvent|null, startsWithin15Minutes: boolean, updatedAt, stale }` |
| GET `/me/calendars/oauth/google/callback` | Browser session and one-time OAuth state | 302 to calendar settings |

Connection records add `sourceHint: string|null`, `wallPrivacy: "full"|"title_only"|"busy_only"|"hidden"`, `enabled: boolean` and `needsReconnect: boolean`. A new connection defaults to enabled and title-only wall details. The secret URL is represented by its domain and final four characters. HTTPS and webcal are supported. Links and tokens are encrypted. Disconnecting deletes the synced event data.

The wall receives `agenda: { items: AgendaEvent[], startsWithin15Minutes, available, updatedAt, stale }` in its feed, with up to 20 items for today and tomorrow. On the wall, title-only strips description, location and URL, busy-only also replaces the title, and hidden removes the calendar. The same visibility applies to the clock line. The signed-in private agenda retains the detail the account can access.

Google Calendar reads the primary calendar using only the event read-only scope. The OAuth flow uses state, PKCE, offline access and incremental authorization. Google Testing mode authorizations with Calendar scopes can expire after seven days. The production flag defaults off. [Calendar scopes](https://developers.google.com/workspace/calendar/api/auth) [Incremental sync](https://developers.google.com/workspace/calendar/api/guides/sync) [Google testing audience](https://support.google.com/cloud/answer/15549945)

See the [calendar fixtures](backend/src/mocks/data/v43-calendars.json). The draft setup variant is added with the registration draft contract.

## Clock (v42)

| Method and path | Request | Success |
|---|---|---|
| GET `/time` | Optional `timezone` IANA name, default `Europe/Tallinn` | `{ serverTime: ISO8601, unixMs: integer, timezone, utcOffsetMinutes: integer, isDst: boolean, nextDstChange: ISO8601|null }` |
| GET `/me/clock-settings` | Signed-in account | `ClockSettings` |
| PUT `/me/clock-settings` | Signed-in account, partial `ClockSettings` | `ClockSettings` |

`ClockSettings = { style: "splitflap"|"digital"|"analog", showSeconds: boolean, showWeekNumber: boolean, showDate: boolean, hourFormat: "24h"|"12h", secondaryTimezones: string[], nightClockOnly: boolean }`. The default is split-flap, 24-hour time, date and ISO week shown, seconds hidden, no secondary zones and ordinary night mode. At most two distinct IANA secondary timezones are accepted. A 12-hour setting requires English.

`GET /screen`, `GET /devices/:id/feed` and `POST /devices/:id/heartbeat` include `X-Server-Time-Ms` with real UTC epoch milliseconds. The heartbeat accepts optional `timeSynced: boolean` and `clockOffsetMs: integer|null`. Positive offset means the device is ahead of the server. Admin device records include `clockNeedsAttention: true` when the last measured absolute error exceeds 30 seconds. The feed includes `clockCorrectionMs`, the negative of that offset for flagged devices and `null` otherwise. It is a display correction.

The screen header and device feed carry `clock: { timezone, date: YYYY-MM-DD, dateEt, namedays: string[], isoWeek: integer, isoWeekYear: integer, sunrise: ISO8601|null, sunset: ISO8601|null, holiday: string|null, nextCalendarEvent: { title, from, to, status: "upcoming"|"ongoing", minutes: integer }|null, settings: ClockSettings }`. These are additive fields for older display builds. The Pi sets its local `timeSynced` status after checking its time service. The wall clock stays hidden until that flag is true. [Clock examples](backend/src/mocks/data/v42-clock.json).

## Phone setup on the Pi

### Display commands and rotation trial (v41)

| Method and path | Request | Success |
|---|---|---|
| POST `/me/devices/:id/commands/:command` | Owner/household account. `command` is `identify\|restart\|wifi-setup\|unpair\|factory-reset`. Body `{ confirmationId?: string }`. | 202 `{ action: CommandState }`. First factory-reset request returns 202 `{ confirmation: { id, expiresAt } }`. |
| GET `/me/devices/:id/commands/:actionId` | Requesting account | `{ action: CommandState }` |
| PATCH `/me/devices/:id` | Accepts optional `rotation: { orientation: "portrait" \| "landscape", rotationDegrees: 0 \| 90 \| 180 \| 270 }` | `{ device, rotationTrial?: RotationTrial }` |
| POST `/me/devices/:id/rotation/:trialId/confirm` | Owner/household account. `{}`. | `{ confirmed: true }` |
| POST `/devices/:id/rotation/:trialId/ack` | Device bearer. `{ applied: boolean }`. | `{ expiresAt }` |

`CommandState = { id, command, status: "queued"|"completed"|"failed"|"timed_out", createdAt, expiresAt, message: string|null }`. An unacknowledged dispatched command expires after 30 seconds. For a restart, reset or Wi-Fi change, acknowledgement means the Pi received the command and is beginning the transition. Factory-reset confirmation IDs are bound to the requesting account and device generation and expire after 30 seconds.

`RotationTrial = { id, orientation, rotationDegrees, applied, expiresAt }`. `GET /me/devices/:id` adds `rotationTrial: RotationTrial|null`. An acknowledged rotation can be confirmed for 15 seconds. The Pi restores its previous rotation locally when that interval expires, including if its connection goes down. Only confirmation persists the rotation. The device receives `device.rotation.trial { deviceId, generation, updatedAt, trial }` and listens for the confirmed `device.settings` revision. [Command and rotation fixtures](backend/src/mocks/data/v41-display-commands.json).

### Corner QR and display profile (v40)

| Method and path | Request | Success |
|---|---|---|
| GET `/devices/:id/remote-qr` | Paired device bearer. Optional `?next=1` returns the next code during the last two minutes of the current window. | `{ url, validFrom, expiresAt, rotateAt }` |
| GET `/r/:token` | 16 base64url characters from the QR. Owner/household recognition uses the account cookie. | `{ deviceId, rights: "view" \| "full", expiresAt }` and a device-scoped remote cookie |
| GET `/remote/:deviceId` | Remote cookie | Opening response plus `{ name, profile: DisplayProfile, nowShowing, attention }` |
| PATCH `/remote/:deviceId/profile` | Remote cookie and partial `DisplayProfile` | `{ profile: DisplayProfile, change: ProfileChange }` |
| POST `/remote/:deviceId/undo` | Remote cookie, `{}` | `{ profile: DisplayProfile, change: ProfileChange }` |
| POST `/devices/:id/now-showing` | Paired device bearer, `{ sceneId }` | `{ accepted: boolean }` |
| GET `/me/devices/:id` | Signed-in owner/household | `{ device, profile: DisplayProfile, remote: RemoteSettings }` |
| PATCH `/me/devices/:id` | Signed-in owner/household, partial `{ name, room, profile, accessMode, qrNotifications, performance }` | `{ device }` |
| POST `/me/devices/:id/history/:changeId/restore` | Signed-in owner/household, `{}` | `{ profile: DisplayProfile, change: ProfileChange }` |

The `DisplayProfile` schema includes display scenes, order, brightness and night schedule, speed `calm|normal|fast`, news balance, news filters and mutes, watchlist, toggles for Baltic, US and EU heatmaps, weather city, ordered stop favourites with optional line and direction, clock style, and theme. OpenAPI defines every nested property and enforces a closed schema. A view session may set only these fields. Full sessions use signed-in settings routes for private data and account changes.

`nowShowing` holds up to five `{ sceneId, title, shownAt, phoneUrl: URL|null }`. `attention` holds `{ id, title, fixPath?: string }` with fix paths available only to full sessions. `ProfileChange = { id, source: "qr"|"owner"|"restore"|"undo", fields: string[], changedAt }`. `RemoteSettings = { mode: "everyone_view"|"household_only"|"locked_24h", lockedUntil: ISO8601|null, notifications: "off"|"daily"|"every_change", history: ProfileChange[], scansByDay: { date, count }[], qrChangeCount, mostChanged: { field, count }[] }`.

The QR path is 19 characters including the 96-bit token. The full URL length depends on `PUBLIC_APP_URL`. Codes rotate every 30 minutes and remain valid for 32 minutes. Remote cookies expire after 30 minutes idle. Locking or switching to household-only ends anonymous sessions. Only a signed-in owner or household member receives full rights. Remote changes affect the selected display and emit `profile.changed { deviceId, generation, revision, updatedAt }`. Undo is available for the latest un-undone change from the same session for ten minutes. Conflicting newer edits yield 409.

The OpenAPI and [display profile fixtures](backend/src/mocks/data/v40-remote-display.json) include the supported fields and example history. All remote and QR responses use `Cache-Control: no-store`.

### Cloud claim (v39)

All paths here use `/api/v1`. Every response carries `Cache-Control: no-store`. Configure `PUBLIC_APP_URL` to an HTTPS site in production. For phone testing on the same LAN, use the computer's LAN IP and run Vite with `--host 0.0.0.0`.

| Method and path | Request | Success |
|---|---|---|
| POST `/devices/:id/setup-session` | Device bearer, `{ bootId: UUID, model?: string, screenSize?: ScreenSize, orientation?: "portrait" \| "landscape" }` | `{ setupUrl, shortCode, expiresAt }` |
| GET `/setup/:token` | 22-character base64url token | `SetupDetails` and phone cookie |
| POST `/setup/by-code` | `{ shortCode }` | `SetupDetails` and phone cookie |
| POST `/setup/claim` | Account and phone cookies, `{ copyFromDeviceId?: string }` | `{ device: Device }` |
| POST `/devices/:id/setup-credential` | Current or preceding device bearer, `{}` | `{ deviceId, deviceToken, generation }` |

`SetupDetails = { suggestedName: string, model: string|null, screenSize: ScreenSize, orientation: "portrait"|"landscape", status: "available", expiresAt: ISO8601 }`. `ScreenSize = { widthPx: integer, heightPx: integer, diagonalInch: number|null }`. The server uses the saved screen dimensions and orientation if the agent has no measurement.

The setup token has 128 bits of entropy and expires after 30 minutes. Devices refresh before expiry. All claim links for a device share a single 15-minute inactivity lock. A new boot ID releases the lock and invalidates the old boot's links. The phone cookie is scoped to `/api/v1/setup`. A second phone receives 409 `SETUP_IN_USE`. An expired, invalid or consumed link receives `SETUP_EXPIRED`. Claim requires a signed-in account. Successful claims invalidate all active links and rotate the bearer. The old bearer works only for credential retrieval until the Pi uses the replacement. The registration draft will use this binding after email verification when Part 5 adds drafts.

The local setup snapshot and its stream include `claimLink: { setupUrl, shortCode, expiresAt } | null`. It is present while an online unclaimed Pi has an active cloud session. Render the link or the code only from this authenticated loopback response.

Unclaimed devices subscribe to `GET /stream?topics=device` with their bearer. Device-only SSE `setup.opened` contains `{ deviceId, generation, updatedAt }`. `setup.progress` adds `step: "opened"|"claimed"`. `device.paired` remains the ownership-generation event. No stream frame contains tokens or phone identifiers. See [the v39 setup examples](backend/src/mocks/data/v39-phone-setup.json). Real and mock flows enforce the same locks and expiry.

The Pi's [local setup OpenAPI](device/openapi.setup.json) and
[setup fixtures](device/fixtures/setup.json) describe loopback and hotspot
routes. The cloud API client describes cloud operations. The loopback token
or local cookie authorizes `GET /local/setup/state` and `GET /local/setup/events`.
The stream sends `setup.state` with the same JSON immediately and on state
changes. It sends a heartbeat every 25 seconds.

The state is `first_boot`, `wifi_setup`, `connecting`, `online_unclaimed` or
`claimed`. `paired` remains true during a paired display's network recovery.
`network` is `none`, `ethernet` or `wifi`. `hotspot` is null until the local
portal is active. When present it supplies the WPA2 Wi-Fi QR text, SSID, portal
address and the current inactivity deadline. A new setup session uses a new
random hotspot password. A failed connection may resume the same session and
credentials. After 20 minutes idle the hotspot closes until reboot or a new
network loss. A known connection skips the temporary hotspot.

`GET /portal/networks` lists cached SSIDs, integer signal percentages and
normalized security. `?refresh=1` requests a new scan. A single radio may
briefly interrupt the hotspot. `POST /portal/connect` accepts `ssid`,
`password` and optional `hidden`. The portal replies 202 before the phone's
hotspot link drops. A failed attempt restores the portal so the phone can
reconnect and read `error`. Failure codes are `WRONG_PASSWORD`, `NO_DHCP`,
`NO_INTERNET`, `UNSUPPORTED_SECURITY` and `CONNECTION_FAILED`. The cached
network response and display state expose the result without reflecting any
submitted credential. WPA2 and WPA3 Personal are supported. Enterprise
networks require a different provisioning path. DHCP and an HTTPS health
check must succeed before the new profile is accepted. Hotspot ingress is
restricted to DHCP, DNS and the portal. Traffic from hotspot clients is never
forwarded. The portal returns its local landing page to OS connectivity probes.

## Finalisation Part 3: HTTP delivery and bounded read snapshots

SSE session-revocation checks validate the captured connection cohort only.
A connection established while that database check is in flight is validated
on a subsequent check; absence from an earlier query cannot revoke it.
Retired GET paths have no development-scenario policy, including when a generic
instrument-detail pattern could otherwise match the same URL. Their authenticated
FEATURE_REMOVED response remains authoritative.

The finalisation error catalogue retires unused SESSION_EXPIRED. Missing or
expired login credentials consistently return401 AUTH_REQUIRED. Exact mock
catalogues and the generated client remove the obsolete enum/message entry;
the complete interface now has829 keys in each of et/en.

Specified before implementation. JSON shapes stay unchanged, including mock
fixtures. Successful finite GET responses expose `ETag` and `Cache-Control`.
`If-None-Match` may return HTTP304 with no body after the usual authentication,
scope and feature checks; reuse the retained representation. JSON weak ETags
describe the uncompressed representation. Supported encodings are Brotli and
gzip, selected by `Accept-Encoding` quality values for compressible bodies of
at least1024bytes. `Vary:Accept-Encoding` keeps representations separate.
Binary/range responses retain their existing handling; SSE is never compressed
and keeps `Cache-Control:no-cache,no-transform`. HTTP keep-alive is60seconds.

Ordinary account data uses private caching with immediate revalidation. Auth,
account exports/settings, administration, device credentials and other
explicitly sensitive responses keep `no-store`; errors/redirects also use
`no-store`. Existing stricter cache policies remain in force. Public static
intro/documentation can cache publicly. API cache validators never bypass
login, disabled-account, admin-mode, paired-device or generation checks.

The backend may retain a validated, serialized read snapshot for15seconds for
the screen/dashboard, current electricity summary, index heatmaps/movers,
signals, map-layer reads and aggregate forecast/data-quality administration.
It is keyed by owner/device generation, preferences, current effective flags,
market-data policy, complete query and representation/locale/calendar context.
Account/settings mutations invalidate that owner's snapshots; administration,
feature-rule changes and shared-content invalidation invalidate affected
snapshots. Screen completion invalidates the old HTTP snapshot **before** its
private stream notification. Household/private-record detail routes are not
included. Only successful validated bodies are retained; no fixture is a real
fallback. `X-Hommik-Cache:HIT|MISS` is a diagnostic header, without user data.
Source timestamps and stale indicators remain in the body.

Use one `/stream` connection for all selected topics. `screen.updated` is a
private durable user event. `transport.vehicles` and `transport.departures` are
volatile reset snapshots without replay IDs; departures use the requesting
owner's walking/filter context. Reconnect triggers fresh transport snapshots.
The same behavior and HTTP headers apply to explicit mock mode.

### Frontend review follow-up

Signal, airport, Baltic interconnector and feature catalogue display text uses
the selected Estonian or English presentation language. The mock `policy` rate
label is `Baasintress` in Estonian and `Policy rate` in English. Commodity and
airport `attribution` fields carry short localized source credits. Provider
licensing and redistribution notes are available with operator source metadata.
Interconnector `statusBasis` and missing feature sample messages are localized.

Mock quotes, charts and commodity signals share one synthetic price series per
instrument. Daily changes come from the preceding trading session, and price
history ends at the quoted close. Mock central banks follow separate synthetic
policy calendars with dated rate decisions. Market instrument display names
such as `Kulla futuur` and `Brenti toornafta futuur` use the selected language.

Mock news uses a small set of fictional stories with coverage from relevant
outlets. `outletCount` in the story list and digest counts editorial outlets.
Multiple feeds from one publisher count once, including ERR's language feeds
and BBC World and BBC Business. The digest captures that count when it is
built. Article lists can be narrowed by reader preferences, and the live story
list can include newer coverage.

New registrations start with stocks disabled and an empty watchlist in both
`markets.watchlist` and the top-level projection. Seeded demo accounts opt in
to a two-symbol watchlist. Existing accounts keep their saved preferences.
`GET /stream` accepts at most 20 symbols per subscription.

The mock `error-upstream` and `error-not-configured` scenarios keep session,
preferences and feature-flag reads available through their normal handlers.
The `slow` scenario can still delay those reads.

Alert rule payloads are discriminated by `type` in OpenAPI. The `price` branch
also uses `params.kind` to distinguish instrument prices from electricity.
Updates may send `type`, `params` or both. The resulting rule must be valid in
all cases, and supplied `params` replace the whole object. Aurora uses
`params: {thresholdKp: number}` from 0 to 9, inclusive, against the observed
planetary Kp index.

#### Frontend handoff for client 28.0.0

- Show the localized rate and instrument names, source credits, interconnector
  explanations, and feature catalogue section errors from the existing fields.
  Licensing and redistribution text is in operator source metadata.
- Use the returned editorial `outletCount` when displaying reach in stories
  and digests. A publisher can contribute several source feeds.
- New preferences start with stocks disabled and an empty watchlist. Fetch
  explicit symbols for examples and subscribe to at most 20 symbols at a time.
- The two mock upstream-error scenarios preserve session and settings reads,
  so signed-in pages can render their individual failure states.
- Narrow alert rules by `type` and price rules by `params.kind`. Version 28
  also reflects the retired operations and the `et | en` language contract.

## S&P reference correction (specified before adapter change)

The DataHub CSV returned200 but retained AES and TECH after they disappeared
from the current US quote snapshot. A working endpoint is not sufficient proof
of a current composition. The reference now cross-checks the publicly published
[SPY holdings workbook](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-spy.xlsx)
(verified200, holdings date3December2026,503 USD equity rows; cash/derivatives
excluded). It replaces those two names with SN and RKT. This is an attributed
tracking-fund holdings cross-check, not an official licensed index file or an
official weighting feed. The workbook's publication date becomes
`constituentsAsOf`; acquisition time remains `constituentsUpdatedAt`.
Only names/tickers/sectors are retained. Fund positions, shares held and weights
are neither prices nor issuer market caps and are never substituted for them.
State Street's terms apply; access grants no market-data redistribution licence.
Existing personal/noncommercial versus licensed-provider restrictions remain.

Monthly refresh validates the XLSX archive/XML limits, known columns, source
date, currency, equity identifiers, duplicate symbols and plausible constituent
count before publishing. Malformed/stale sources retain the last verified
reference. When the workbook omits sectors, verified reference classifications
are retained; a new unclassified issuer remains Other until classified. A missing US cap may use the existing public Nasdaq issuer-summary
source (verified BF.B summary200), capped at three supplemental requests per
refresh with a six-hour cache. HTTP heatmap reads still use stored snapshots.
There is no response-shape change. Updated exact mock variants/OpenAPI/SDK are
published before the adapter correction.

## Finalisation Part 2: one-screen snapshot

Specified before implementation. `GET /screen?layout=desktop|portrait|landscape|mobile`
(default desktop) requires a session or paired-device token and resolves only
that account/device owner's context. No email, stored address or admin data is
included. It replaces the initial dashboard/news fan-out; do not make a second
`/news?limit=40` call. Exact strict schemas are in `backend/src/api/screen-types.ts`.

```ts
type ScreenSection<T> =
  | { status: "ok" | "stale"; data: T }
  | {
      status: "unavailable" | "error";
      error: { code: ServerErrorCode; message: string };
    };
type ScreenEvent = Omit<Event, "articles">;
type ScreenIndex = IndexHeatmap & {
  selection: "all" | "top100" | "largest-known-caps";
};
type Screen = {
  layout: "desktop" | "portrait" | "landscape" | "mobile";
  generatedAt: ISO8601;
  refreshAfterSeconds: number;
  updatedAt: ISO8601;
  stale: boolean;
  sections: {
    header: ScreenSection<{
      date: "YYYY-MM-DD";
      displayName: string;
      city: City;
      language: "et" | "en";
      namedays: string[];
    }>;
    news: ScreenSection<{
      lead: Article | null;
      headlines: Article[];
      events: ScreenEvent[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    weather: ScreenSection<{
      city: City;
      current: Weather["current"];
      hourly: Weather["hourly"];
      daily: Weather["daily"];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    electricity: ScreenSection<{
      summary: ElectricityNowSummary;
      prices: FinalSlot[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    heatmaps: ScreenSection<{
      items: ScreenIndex[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    watchlist: ScreenSection<{
      quotes: Quote[];
      missingSymbols: string[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    signals: ScreenSection<{
      euribor:
        | (Omit<Euribor, "rates"> & { rates: Omit<EuriborRate, "history">[] })
        | null;
      macro: {
        id: string;
        name_et: string;
        name_en: string;
        latest: MacroLatest | null;
      }[];
      commodities: {
        id: string;
        name_et: string;
        name_en: string;
        priceEur: number | null;
        eurUnit: string;
        changePct: number | null;
        observedAt: ISO8601 | null;
        whyItMatters: { et: string; en: string };
      }[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    departures: ScreenSection<BatchDepartures>;
    map: ScreenSection<{
      events: ScreenEvent[];
      updatedAt: ISO8601;
      stale: boolean;
    }>;
    notifications: ScreenSection<{ unreadCount: number }>;
  };
};
```

`Event`, `Weather`, `FinalSlot`, `ElectricityNowSummary`, `IndexHeatmap`,
`Quote`, `Euribor` and `BatchDepartures` retain the exact endpoint schemas
specified here/OpenAPI. `MacroLatest` is exactly
`{period:string,ee:number,eu:number,differencePp:number}`. All ten sections are
always present. News has one lead, at most10 other headlines and5 events;
weather has at most24 hourly/7 daily samples; today's final-price chart has
at most100 slots (DST supported). Heatmaps contain exactly three indices:
S&P at most100 individual symbols plus sector-others, all50 EURO STOXX and
all Tallinn constituents. Incomplete S&P cap coverage uses
`selection:'largest-known-caps'`, without claiming a complete top100. Stops
are capped at five favourites with three departures each; map events at10.
Layouts select presentation density, without changing these field shapes.

Reads use a bounded per-owner memory snapshot. Personal preference revision,
feature/licence context, device generation and development clock/scenario
separate caches. Successful account/settings mutations invalidate the owner's
snapshot. A cold read returns the available header and explicit unavailable
sections, then builds the snapshot in the background; no invented observations
or blocking external fan-out. `generatedAt` is the assembly time, individual
timestamps retain source freshness, and an expired snapshot is marked stale.
An unavailable section does not turn the whole screen into HTTP500. The cache
targets warmed p95 under200ms; provider outages stay visible per section.

`/stream?topics=screen,prices,news,electricity,notifications,departures,vehicles`
continues to use one connection (add `lines`/`stopIds` for transport). New private,
reconnect-safe `screen.updated` payload is exactly
`{sectionIds:('header'|'news'|'weather'|'electricity'|'heatmaps'|'watchlist'|'signals'|'departures'|'map'|'notifications')[],updatedAt:ISO8601,stale:boolean}`.
It invalidates the named sections; refetch the already-built `/screen` snapshot.
It never contains another account's data. Price/news/transport events continue
to support immediate local updates. Heartbeat/replay/auth rules are unchanged.

Example: `curl -b cookies.txt 'http://localhost:3001/api/v1/screen?layout=portrait'`.

## Finalisation Part 2: index heatmaps and map aggregates

Specified before implementation. `GET /markets/heatmap?index=sp500|eurostoxx50|omxt&language=et|en`
returns the exact shape below. `language` defaults to the user's interface
language. The legacy `universe=baltic|us|eu` branch is retained with its old
response (also selected when neither selector is given); specifying both
selectors is400. Neither branch includes the removed comparison endpoint.

```ts
type IndexSymbol = {
  symbol: string;
  name: string;
  currency: string;
  price: number | null;
  changePct: number | null;
  marketCap: number | null;
  isTop100: boolean | null;
  live: boolean;
  delayed: boolean;
  observedAt: ISO8601 | null;
};
type IndexHeatmap = {
  index: "sp500" | "eurostoxx50" | "omxt";
  name: string;
  currency: "EUR" | "USD";
  constituentsAsOf: "YYYY-MM-DD";
  constituentsUpdatedAt: ISO8601;
  constituentsStale: boolean;
  constituentCount: number;
  pricedCount: number;
  marketCapCount: number;
  top100Complete: boolean;
  marketCapBasis: "provider-reported-symbol";
  sectors: {
    sector: string;
    sectorId: string;
    sectorNames: { et: string; en: string };
    symbols: IndexSymbol[];
    others: {
      count: number;
      pricedCount: number;
      marketCap: number | null;
      changePct: number | null;
    } | null;
  }[];
  attribution: { name: string; url: string; license: string }[];
  available: boolean;
  reason: string | null;
  updatedAt: ISO8601;
  stale: boolean;
};
```

All reference constituents remain present, including unavailable quotes. The
S&P list has503 securities (multiple share classes), EURO STOXX50 has50 and
the verified Tallinn snapshot has18. `isTop100` is null for S&P until **every**
constituent has a known comparable USD cap; otherwise it marks exactly100
largest caps. It is false for the other indices. `others` is S&P-only and
counts the remaining securities in that sector, without removing them from
`symbols`. If complete ranking is unavailable, `others` is null. Its change
is weighted only by known positive caps with a known change; unpriced names
are counted explicitly. Null never means zero. Provider caps are indicative
per-symbol values, not official index weights; share classes may use issuer
caps. `available` means at least one priced constituent; partial coverage is
`reason:'PARTIAL_COVERAGE'`. Unconfigured/licence-restricted sources expose no
old unapproved quote. `live` is true only with an explicit provider entitlement;
public web snapshots are always `live:false,delayed:true`.

Reference lists are stored in the database with an attributed, verified seed
for a cold start, and checked by a monthly job. Price jobs use batch snapshots,
one-minute cache during regular sessions and15-minute cache outside them.
Provider quotas override freshness targets. HTTP reads never issue hundreds of
per-symbol external requests. Cached real observations retain their timestamps
and stale status. EU caps may remain null when no permitted source supplies
them; no ADR cap or fabricated size is substituted.

Sources verified5December2026: [DataHub S&P list](https://raw.githubusercontent.com/datasets/s-and-p-500-companies/main/data/constituents.csv)
and [EURO STOXX50 composition](https://en.wikipedia.org/wiki/EURO_STOXX_50)
(derived reference lists, CC BY-SA4.0, attribution/share-alike retained);
[Nasdaq Tallinn shares](https://nasdaqbaltic.com/statistics/en/shares) and
[All-Share methodology](https://indexes.nasdaq.com/docs/Methodology_Baltic_All-Share.pdf)
(attributed factual snapshot; investment vehicles excluded, controlling
ownership can also exclude a company). No subscription-only index weights are
accessed. [Nasdaq screener](https://api.nasdaq.com/api/screener/stocks?tableonly=true&download=true)
returns7333 rows in one call; Yahoo spark returned a three-symbol EU batch200.
These web adapters retain personal/noncommercial restrictions and are disabled
in licensed/commercial mode. Approved Twelve Data access retains its symbol,
display-rights, retention and per-symbol-credit limits. Access to an endpoint
does not grant redistribution rights. Missing rights/data remain explicit.

For `GET /layers/:id?zoom=0..4`, each **aggregated point group** now has GeoJSON
`geometry:{type:'Point',coordinates:[longitude,latitude]}` at the mean observed
position, with existing feature metadata and
`properties.data:{aggregate:true,count:number,dominantType:string,types:Record<string,number>,cell:[west,south,east,north]}`.
`cell` is grouping metadata only; never render it as a square. Grid IDs and
`rendering:{zoom,mode:'grid',cellSizeDegrees,pointCount}` remain compatible.
Real cable/polygon/line geometry is preserved. At zoom≥5 individual features
remain capped at5000. Missing-key layers remain listed with `available:false`
and a short reason. Correct UTF-8 names are Läänemeri and Lähis-Ida.

Examples: `curl -b cookies.txt 'http://localhost:3001/api/v1/markets/heatmap?index=sp500'`
and `curl -b cookies.txt 'http://localhost:3001/api/v1/layers/ships?zoom=2'`.

## Finalisation Part 2: electricity and signals

These additions are specified before their handlers. Every response uses the
session/paired-device gate. Exact schemas are in
`backend/src/api/data-finalisation-types.ts`; native/canonical examples and the
generated SDK accompany the contract increment. All amounts are finite numbers;
missing observations remain null. `DataMeta` means exactly
`{available:boolean,reason:string|null,updatedAt:ISO8601,stale:boolean}`.

`EnergyPackage` is `{operator,operatorName,package,packageName,displayName}` with
string fields. Display names come from verified tariff rows, for example
`Elektrilevi Võrk 2`. Fees and VAT retain timestamp-specific validity.

`GET /electricity/now-summary` returns:

```ts
DataMeta & {
  now: ISO8601; package: EnergyPackage; current: FinalSlot|null;
  level: "cheap"|"normal"|"expensive"|null;
  comparison: { today: PriceReference; last30Days: PriceReference };
  nextCheaper: {from:ISO8601;to:ISO8601;finalCentsKwh:number;minutesUntil:number}|null;
  cheapestWindow: FinalWindow|null;
  tomorrow: {
    published:boolean;averageFinalCentsKwh:number|null;changePct:number|null;
    text:{et:string;en:string};expectedAt:ISO8601;minutesUntilExpected:number;
  };
  warnings:string[];
}
type PriceReference = {
  averageFinalCentsKwh:number|null;differencePct:number|null;
  level:"cheap"|"normal"|"expensive"|null;
  coveredHours:number;expectedHours:number;
};
```

`FinalSlot` and `FinalWindow` retain the exact `/electricity` shapes. References
use duration-weighted final prices: today's complete known slots and the previous
30 local calendar days. Cheap/expensive require a20% difference from each
reference (absolute denominator for negative prices, minimum2c/kWh threshold
around zero). Overall cheap/expensive requires agreement; otherwise normal.
Missing references remain null and produce a warning. The next cheaper slot uses
future official prices from today/tomorrow, never an assumed future price.
The cheapest contiguous window is three hours. Tomorrow's percentage compares
full-day weighted averages; missing/near-zero denominators yield null.

The expected Elering publication is14:45 Europe/Tallinn, an estimate rather than
a promise; a delayed publication leaves the countdown at zero. This corrects the
older approximate CET wording using [Elering's current explanation](https://estfeed.elering.ee/exchange-prices).
The existing electricity publication notification becomes an idempotent
`electricity-published` notification with et/en summary; it follows electricity
notification opt-ins and existing quiet-hour/delivery settings.
Eligibility uses an enabled electricity price alert/rule or an explicit
`forecast-settings.notifyChanges` subscription; it does not subscribe every
account automatically. Planner cost estimates assume uniform task consumption.

`GET /electricity/month` returns:

```ts
DataMeta & {
  month:"YYYY-MM";from:ISO8601;to:ISO8601;package:EnergyPackage;
  averageFinalCentsKwh:number|null;spotAverageFinalCentsKwh:number|null;
  consumption:{monthlyKwh:number|null;estimatedMonthToDateKwh:number|null;
    basis:"uniform-over-month-hours"};
  estimatedBillEur:number|null;variableCostsEur:number|null;fixedCostsEur:number|null;
  monthlyFixedCosts:{networkExVatEur:number;vatEur:number;totalEur:number};
  comparison:{fixedOfferExVatCentsKwh:number;spotBillEur:number|null;
    fixedBillEur:number|null;savingsWithSpotEur:number|null;text:{et:string;en:string}}|null;
  coverage:{coveredHours:number;expectedHours:number;complete:boolean};warnings:string[];
}
```

The month is in Europe/Tallinn and ends at request time. Consumption and fixed
costs are prorated by elapsed real month hours, including DST. Bills are estimates,
not meter readings; missing consumption leaves bill amounts null. A fixed-offer
comparison uses the saved ex-VAT offer and identical fees/margin/network for both
contracts. Positive `savingsWithSpotEur` means spot was cheaper. Incomplete price
history is disclosed; no missing price is silently filled with zero.

`GET /electricity/plan?hours=3&kwh=2&days=7` accepts quarter-hour multiples0.25–24,
optional kWh>0 up to1000, and days1–7. Days include today's remaining future
intervals; past slots and windows crossing a local day boundary are excluded.
It returns `DataMeta & {from,to,hours,kwh:number|null,days,package:EnergyPackage,
best:ForecastWindow|null,windows:ForecastWindow[],forecastAvailable:boolean,
modelVersion:string|null,generatedAt:ISO8601|null,missingDates:string[],warnings:string[]}`.
Windows use the existing exact forecast-window shape, ordered by average final
P50 price then start time; at most one complete contiguous window per day.
Official prices always supersede predictions. The legacy window/best-days routes
remain compatibility reads.

`/electricity/forecast`, `/electricity/forecast/summary` and
`/electricity/forecast/best-days` add required `forecastAvailable:boolean`, true
when predicted slots contribute. A disabled/unconfigured/unavailable forecasting
integration must still serve available official prices and false, without
`SERVICE_STARTING`. An evaluated cached forecast can be served stale; no fixture
or invented baseline replaces missing observations. The electricity module's
own kill switch still applies.

`GET /signals/euribor` returns:

```ts
DataMeta & {
  source:"Bank of Finland / EMMI";sourceUrl:string;attribution:string;delayHours:24;
  rates: (DataMeta & {tenorMonths:3|6|12;date:"YYYY-MM-DD"|null;
    ratePct:number|null;change1mPp:number|null;change1yPp:number|null;
    history:{date:"YYYY-MM-DD";ratePct:number}[]})[];
  loan:{tenorMonths:3|6|12;marginPct:number;balanceEur:number;remainingMonths:number;
    nextResetDate:"YYYY-MM-DD"|null;previousRatePct:number|null;latestRatePct:number|null;
    paymentNowEur:number|null;paymentAtResetEstimateEur:number|null;
    monthlyChangeEur:number|null;estimateNotFutureFixing:true;
    assumptions:string[];text:{et:string;en:string}}|null;
}
```

Exactly three tenors are returned, with daily observations for the last12 months.
Changes are percentage points against the last available business day on/before
the calendar1-month/1-year reference, with a maximum7-day gap. The source is24h
delayed, so `date` is never described as a new fixing today. Saved enabled loans
use equal-monthly annuity arithmetic with no assumed interest floor/fees; current
payment requires a saved previous fixing. The reset estimate applies the latest
reported fixing at the next reset and explicitly is not a forecast of that fixing.
Source: [Bank of Finland official daily/historical XML and EMMI terms](https://www.suomenpankki.fi/en/statistics/interest-rates-and-exchange-rates/euribor-rates/).
The free source permits noncommercial use; commercial redistribution requires
EMMI permission. Commercial mode without `EURIBOR_REDISPLAY_APPROVED=true` returns
unavailable `LICENSE_REQUIRED`, not substituted monthly averages or overnight rates.

`GET /signals/macro?region=ee|eu` retains its existing fields. Each indicator adds
`latest:{period:string,ee:number,eu:number,differencePp:number}|null` and
`history:{period:string,ee:number|null,eu:number|null}[]`. Both regions use the same
latest period with non-null observations for both; legacy `values` contains that
region's aligned series. Monthly series have24 periods; GDP has8 quarters (24
months), with missing observations retained as null. Inflation uses current full
`prc_hicp_minr`, `coicop18=TOTAL`, `unit=RCH_A`; unemployment `UNE_RT_M`; GDP
`NAMQ_10_GDP`. Attribution: Eurostat / European Commission, CC BY4.0, dataset and
period retained. The old12-month HICP shortcut is no longer used.

`GET /signals/commodities` retains its existing fields. Each item adds
`priceEur:number|null`, `eurUnit:string`, `fxDate:"YYYY-MM-DD"|null`,
`history:{date:"YYYY-MM-DD",price:number,priceEur:number|null,fxDate:"YYYY-MM-DD"|null}[]`
(at most100 daily observations), and `whyItMatters:{et:string,en:string}`.
History uses provider daily timestamps in UTC; FX uses the last available ECB
business-day reference on/before each observation (at most7 days old), not a
current rate applied retrospectively. Wheat is quoted in US cents/bushel and
divided by100 before conversion to EUR/bushel; gold is EUR/troy ounce, Brent
EUR/barrel and TTF EUR/MWh. Missing FX leaves EUR values null. Yahoo Finance and
exchange personal/noncommercial terms remain in force; commercial/approved-provider
mode cannot silently use the unlicensed Yahoo adapter. Frankfurter/ECB reference
rates retain ECB attribution. No paid-only source or trading endpoint is added.

## Finalisation Part 2: transport and retired operations

These provisions supersede the corresponding older sections. New transport
operations use the same session/paired-device gate as other data. Geographic
coordinates are WGS84 degrees; timestamps are ISO8601 instants. Provider gaps
remain null or unavailable, with cached real observations marked stale.

The following authenticated GET operations are retired and return HTTP410
`{"error":{"code":"FEATURE_REMOVED","message":"This feature has been removed."}}`
(message localised et/en): `/transport/ferries`, `/transport/roads`,
`/signals/predictions`, `/markets/compare`. They are absent from generated
OpenAPI operations/SDK and from capabilities, search, settings and device scenes.
Their tombstones remain testable; unauthenticated callers still receive401.
Road conditions include road weather, ice roads and road warnings. General
weather warnings and the airport board remain supported. Legacy travel
collectors are disabled unless explicitly enabled for internal maintenance;
enabling a collector does not restore retired HTTP operations.

All new transport collections include these exact top-level metadata fields:

```ts
type TransportMeta = {
  available: boolean;
  reason: string | null;
  source: string;
  sourceUrl: string;
  attribution: string;
  updatedAt: string;
  stale: boolean;
};
type TransportType = "bus" | "tram" | "trolley" | "train";
type Stop = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  code: string | null;
};
type Direction = { id: string; headsign: string };
type Line = {
  id: string;
  shortName: string;
  type: TransportType;
  color: string | null;
  directions: Direction[];
};
```

`color` is a source-provided `#RRGGBB` colour or null. IDs are opaque: Tallinn
lines use `tal:<type>:<line label>`, national routes use `gtfs:<route id>`.

`GET /transport/stops/nearby?lat=&lon=&radius=1000&limit=10` requires both
coordinates; radius100–5000 metres, limit1–20. Response:

```ts
TransportMeta & {
  origin: { lat: number; lon: number }; radiusMeters: number;
  walkingEstimate: "straight-line";
  stops: (Stop & { distanceMeters: number; walkingMinutes: number; lines: Line[] })[];
}
```

Walking minutes are explicitly an estimate from straight-line distance, not a
routed walking journey. Request origins are not persisted.

`GET /transport/departures?stopIds=1627,gtfs:123` accepts1–10 distinct stop IDs.
Optional `lat`/`lon` must occur together and supply an ephemeral walking origin.
Response:

```ts
type Departure = {
  lineId: string;
  route: string;
  directionId: string | null;
  headsign: string;
  type: TransportType;
  color: string | null;
  scheduledAt: string;
  realtimeAt: string | null;
  minutesUntil: number;
  isRealtime: boolean;
  delaySeconds: number | null;
  vehicleId: string | null;
  leaveIn: number | null;
};
type Departures = TransportMeta & {
  stops: {
    stop: Stop;
    walking: {
      minutes: number | null;
      distanceMeters: number | null;
      weatherExtraMinutes: number;
      origin: "request" | "consented-address" | null;
      reason: "ORIGIN_REQUIRED" | "WEATHER_UNAVAILABLE" | null;
    };
    departures: Departure[];
    available: boolean;
    reason: string | null;
    updatedAt: string;
    stale: boolean;
  }[];
};
```

National schedules include Elron trains. Unknown realtime/delay/vehicle values
are null; they are never inferred from an upstream failure. `minutesUntil` is
rounded down from the best available departure time. A negative `leaveIn` means
the estimated leave time has already passed. Without an explicit origin or a
consented stored address, walking/leaveIn remain null (`ORIGIN_REQUIRED`);
the city centre is never substituted for a home. Snow/ice adjustments require
an actual weather observation. Per-stop failures do not remove other stops.
The deprecated singular `?stopId=` keeps its previously documented single-stop
response; it cannot be combined with `stopIds` or walking-origin parameters.
Departures are bounded current snapshots (max300 departures per stop), so
cursor/pageSize parameters are retired for this operation in both representations.

`GET /transport/vehicles?lines=tal:bus:18,tal:tram:T1` optionally filters1–30
line IDs/labels; absent `lines` returns the available Tallinn fleet:

```ts
type Vehicle = {
  id: string; lineId: string; line: string; headsign: string | null;
  type: TransportType; color: string | null; lat: number; lon: number;
  heading: number | null; speedKmh: number | null; delaySeconds: number | null;
  nextStop: { id: string; name: string; estimated: boolean } | null;
  observedAt: string;
};
TransportMeta & { vehicles: Vehicle[]; lastUpdateAt: string | null }
```

`observedAt` is the time the source position was observed by this backend; the
GPS feed supplies no independent fix timestamp. Missing speed, delay and next
stop remain null. The provider's free-text tooltip is not a next-stop value.

`GET /transport/lines/:id/shape` returns:

```ts
TransportMeta & {
  type: "FeatureCollection"; line: Line | null;
  features: {
    type: "Feature"; id: string;
    geometry: { type: "LineString"; coordinates: [number, number][] };
    properties: {
      lineId: string; shapeId: string; directionId: string | null;
      headsign: string; color: string | null;
    };
  }[];
}
```

Unknown lines return404 `NOT_FOUND`; a known line with no source geometry
returns an empty unavailable collection, never a fabricated straight line.

`GET /me/stops` now returns
`{stops:(Stop & {lineIds:string[],directionIds:string[]})[]}`.
`POST /me/stops {stopId,lineIds?:string[],directionIds?:string[]}` remains201
with an empty body; omitted filters preserve an existing favourite.
New `PUT /me/stops/:stopId {lineIds?:string[],directionIds?:string[]}` requires
at least one field and returns `{stop:Stop & {lineIds:string[],directionIds:string[]},updatedAt,stale}`.
Arrays are distinct, max30 line IDs and30 direction IDs. These remain owner-only
operations; ordinary preference saves preserve filters for unchanged favourites.

SSE gains optional `topics`, `lines`, `stopIds`: comma-separated distinct values.
Topics are `prices,news,electricity,notifications,device,home,household,calendar,vehicles,departures`.
Existing topics remain the default; `vehicles`/`departures` require explicit
subscription. Lines max30, stops max10. New `transport.vehicles` payload is
`{vehicles:Vehicle[],reset:boolean,updatedAt,stale}`; new `transport.departures`
payload is `Departures`. Vehicle batches update every5–10seconds and are filtered
to subscribed lines (and viewport when supplied). Reconnect retains existing
cursor/authentication/ownership checks and supplies current position state.

Verified sources (5December2026): Tallinn GTFS, SIRI departures and GPS all
returned200; the city's own `planner.js` confirms GPS field meanings. Retain
`Tallinn transport / originating operator`; explicit dataset redistribution
terms remain unestablished. National GTFS returned200; the ministry's
[open-data page](https://www.agri.ee/regionaalareng-uhistransport/uhistransport-ja-reisimine/uhistranspordiregistri-avaandmed)
permits free use; retain `Regionaal- ja Põllumajandusministeerium / peatus.ee`.
Source metadata/hashes: `backend/verification/finalisation-data-sources.json`.

## Finalisation Part 1: accounts and questionnaire

This section supersedes earlier guest access and language provisions. Interface,
settings, onboarding, place labels and narration support **et (default), en**.
Other content-language news source rows may remain stored, but Russian sources
are disabled. Existing `/onboarding/steps/*` remains an authenticated compatibility
API; it never creates guest sessions. `guestSessionId` is removed from auth inputs
and onboarding responses. Every data operation requires a live cookie session or
an authenticated **paired** device token; owner-only operations still require the owner
session, and device tokens never inherit administration. Missing authentication
returns 401 `AUTH_REQUIRED`. Public operations are `/health*`, `/auth/*`, device
registration/pairing-code, device-authenticated unpaired status, `/s/:code` and
`/public/intro`. Docs/OpenAPI contain no live data. Removed operations in later
sections retain their documented 410 after authentication.
The static intro remains available while database readiness is degraded. Requests
without any session/device credential receive `AUTH_REQUIRED` before data readiness.

Unpaired devices may perform pairing/status/heartbeat/update bootstrap operations;
data catalogues and live-data streams return403 `DEVICE_UNPAIRED` until pairing.
Bearer devices can access only their own `/devices/:id/*` scope; another device's
path returns403 `DEVICE_SCOPE_FORBIDDEN` before resource lookup.

Publisher metadata is distinct from interface selection. `/admin/feeds`,
`/news/sources` and `/catalog/news` retain ISO language codes matching
`^[a-z]{2,3}$`, including disabled Russian publisher rows. This does not enable
Russian interface copy, narration or default feed selection.
Malformed legacy feed language metadata is reported as `und` (undetermined).

The legacy GuestSession table is removed after the verified reset. Obsolete
`GUEST_SESSION_INVALID` and `UNAUTHORIZED` codes are removed from the current
catalogue; missing, expired or revoked sessions use `AUTH_REQUIRED`. Invalid login
credentials and invalid device credentials retain their specific error codes.

The exact executable JSON shapes are in `backend/src/api/finalisation-types.ts`;
complete request/response fixtures are `backend/src/mocks/data/v37-finalisation.json`.
All dates below are ISO8601 instants; date-only values are YYYY-MM-DD. Each data
response has `updatedAt` and `stale`. The existing canonical media envelope applies.

| Method/path                         | Request                                                                                | Response                                                                                                                                                                                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET /public/intro                   | `lang?: et\|en`                                                                        | `{ productName:"Hommik", language:et\|en, features:[string,string,string] }` (static)                                                                                                                                                              |
| GET /me/admin-mode                  | none                                                                                   | `{adminModeEnabled:boolean,updatedAt,stale}`; verified stored admins only, including when off                                                                                                                                                      |
| PUT /me/admin-mode                  | `{adminModeEnabled:boolean}`                                                           | same; atomic audited preference update, closes old live streams                                                                                                                                                                                    |
| GET /onboarding/questions           | none                                                                                   | `Questionnaire` below                                                                                                                                                                                                                              |
| PUT /onboarding/answers/:questionId | `{answer:QuestionValue,skipped?:boolean=false,revision:integer>=0}`                    | `Questionnaire`; 409 `ONBOARDING_CONFLICT` on stale revision; 409 `ONBOARDING_FINISHED` after completion/skip                                                                                                                                      |
| GET /me/loan                        | none                                                                                   | `{loan:LoanSettings,updatedAt,stale}`                                                                                                                                                                                                              |
| PUT /me/loan                        | partial LoanSettings                                                                   | same                                                                                                                                                                                                                                               |
| POST /me/usage                      | `{kind:"open"\|"expand"\|"detail"\|"search-empty",module:UsageModule,count?:1..100=1}` | 202 `{accepted:true}`; only aggregated daily counters, never article IDs/search terms                                                                                                                                                              |
| GET /admin/stats/users              | `from?,to?` (date-only, <=366 days)                                                    | `UserStatistics` below                                                                                                                                                                                                                             |
| GET /admin/stats/onboarding         | same                                                                                   | `OnboardingStatistics` below                                                                                                                                                                                                                       |
| GET /admin/stats/usage              | same                                                                                   | `{items:{day,kind,module,count}[],updatedAt,stale}`                                                                                                                                                                                                |
| GET /admin/stats/devices            | same                                                                                   | `{total,online,offline,versions:{appVersion,agentVersion,count}[],errors,updatedAt,stale}`                                                                                                                                                         |
| GET /admin/stats/system             | same                                                                                   | `{endpoints:{endpoint,method,requests,errors,errorRate,p50Ms,p95Ms}[],sources:{id,available,lastSuccessAt,lastError}[],jobFailures:{name,count}[],window:"since-process-start",updatedAt,stale}`; endpoint histograms are process-local aggregates |

`UsageModule = news|weather|electricity|markets|currency|map|signals|transport|calendar|settings|search`.
`LoanSettings = {enabled:boolean,tenorMonths:3|6|12,marginPct:number(0..20),balanceEur:number(0..10000000),remainingMonths:integer(1..600),previousRatePct:number(-5..30)|null,nextResetDate:date|null}`.
Loan amounts are optional: defaults disabled,6,1.5,0,240,null,null; balances are
never required to finish onboarding. PUT is owner-only and validates a real date.

`Questionnaire = {revision:integer,status:"pending"|"in_progress"|"completed"|"skipped",currentQuestionId:QuestionId|null,questions:Question[],answers:Record<QuestionId,{answer:QuestionValue,skipped:boolean,answeredAt:instant}>,startedAt:instant|null,completedAt:instant|null,updatedAt,stale}`.
Only answered IDs are present in `answers`.
`Question = {id:QuestionId,title:{et,en},help:{et,en}|null,kind:"text"|"number"|"boolean"|"choice"|"multi"|"loan",options:{value:string|number|boolean,label:{et,en}}[],defaultAnswer:QuestionValue,optional:boolean,visible:boolean}`.
`QuestionValue = string|number|boolean|string[]|LoanSettings|null`.

| QuestionId       | Answer and default                            | Branch/help                                                                                               |
| ---------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| name             | string 1..80; registered display name         | always                                                                                                    |
| city             | seeded city ID; tallinn                       | always                                                                                                    |
| nearby-stops     | stop ID array max20; []                       | optional nearest stops from chosen city/GPS; no implicit home address storage                             |
| interests        | category IDs max20; []                        | always                                                                                                    |
| news-balance     | number0..100;50                               | 0 Estonia,100 world                                                                                       |
| electricity      | boolean;true                                  | whether user pays                                                                                         |
| network-operator | active operator ID;elektrilevi                | electricity=true; help points to bill/network contract                                                    |
| network-package  | active package ID;vork-2                      | electricity=true; official display name/help                                                              |
| energy-contract  | spot or fixed; spot                           | electricity=true                                                                                          |
| fixed-price      | ex-VAT c/kWh number(-100..1000) or null; null | fixed contract only; skip keeps final pricing unavailable until entered, never substitutes a made-up rate |
| consumption      | kWh1..100000;150                              | electricity=true; flat150/house600/electric heating1500                                                   |
| stocks           | boolean;false                                 | always                                                                                                    |
| markets          | sp500/eurostoxx50/omxt array;[]               | stocks=true                                                                                               |
| watchlist        | supported ticker array max100;[]              | stocks=true                                                                                               |
| loan             | LoanSettings; disabled defaults               | optional                                                                                                  |
| transport        | bus/tram/train/car/bike array;[]              | always                                                                                                    |
| favourite-stops  | existing stop IDs array max20;[]              | transport contains bus/tram/train                                                                         |
| screen           | computer, wall-tablet, tv or phone; computer  | always                                                                                                    |
| orientation      | portrait or landscape; landscape              | always                                                                                                    |

Skipping saves the sensible default immediately. Hidden branch answers are retained
for resuming, but do not enable a disabled feature. Updating an earlier answer
recalculates the next visible question. Complete/skip uses existing onboarding
terminal operations and cannot trigger automatic first-login onboarding again.
Clients request existing `POST /onboarding/preview {preferences:{}}` after any
saved answer; it previews the saved preferences with cache-only real sections. Nearest
stops accept coordinates; an address lookup is explicit and separately documented
before use. Raw addresses are never logged or stored by the questionnaire.

Admin bootstrap runs atomically when an allowlisted address verifies its email;
registration alone grants nothing. `ADMIN_EMAILS=radevall@mail.ee` is local config,
not an account/password seed. Dev without SMTP prints a local verification URL,
never a password. `Preferences.adminModeEnabled` defaults true. Disabling it keeps
the role, suppresses effective admin fields/capabilities and causes all admin
operations to return 403 `ADMIN_MODE_OFF`. The two `/me/admin-mode` operations are
the explicit settings exception allowing the stored admin to switch back on.
Ordinary users/device tokens cannot invoke them. Session checks and transactional
admin writes both enforce this preference.

`GET /admin/audit-log` additionally accepts `targetType?,targetId?,from?,to?`
(instants), retains its cursor/limit/actor/action filters, and each item adds
`before:JSON|null,after:JSON|null`. Only allowlisted administrative state is
recorded: roles, disabled flags, source/feature flags, curation, queue IDs and
sanitized configuration; never passwords, bearer tokens, private messages or
arbitrary request bodies. Failed attempts retain the attempted before-state and a null after-state. Bootstrap and
admin-mode role/preference changes are audited in their transaction.

`UserStatistics = {total,verified,unverified,registrations:{date,count}[],active:{dau,wau,mau,method:"hyperloglog",relativeError:0.0325},retention:{signupWeek,registered,weeks:{week,active,rate}[]}[],updatedAt,stale}`.
Counts exclude disabled accounts only where specifically labelled active. Active
unique estimates use daily/cohort 1024-register sketches, without persisted user
IDs, hashes, article IDs or reading histories; rates are bounded0..1. Retention
week0 begins at signup cohort Monday in UTC; current incomplete weeks remain
included. The date range filters registrations/cohorts; activity uses the final
date's trailing1/7/30day windows. System latency histograms cover process lifetime;
source/job statistics and devices are durable snapshots with filtered errors.

`OnboardingStatistics = {started,completed,skipped,averageCompletionSeconds:number|null,questions:{id,answered,skipped,dropoffs}[],updatedAt,stale}`.
Funnel counts aggregate resumable questionnaire state in the selected signup/date
window. `dropoffs` counts incomplete users whose next visible question is that ID.
No individual reading or search history is exposed by any statistics endpoint.

## Earlier contract history (superseded where noted)

### Part1 address lookup and owner export

Before implementation: `POST /onboarding/address` (session required), strict body
`{address:string(4..200),storeAddress?:boolean=false,revision:integer>=0}`.
It resolves an Estonian street address within the chosen city and saves the
nearest three known stop IDs as the `nearby-stops` answer using the same revision
guard. Ambiguous results return409 `ADDRESS_AMBIGUOUS`, no result returns404
`ADDRESS_NOT_FOUND`; a provider failure returns cached real in-memory results with
`stale:true`, or503. Mock mode uses the explicit fixture only.
Response200 is exactly
`{stops:{id:string,name:string,lat:number,lon:number,distanceMeters:integer>=0,walkingMinutes:integer>=0}[],storedAddress:string|null,addressStorageConsent:boolean,questionnaire:Questionnaire,attribution:string,updatedAt:instant,stale:boolean}`.
Stops are ordered by distance, at most5, within5km. If none are known, return503
`TRANSIT_UNAVAILABLE` rather than claiming the address has no public transport.
The home coordinate is transient and never copied to city/GPS preferences.

`Preferences.location` adds defaulted `homeAddress:string|null=null` and
`addressStorageConsent:boolean=false`. Only explicit `storeAddress:true` retains
the normalized street address; otherwise both address and consent are cleared and
only stop IDs are persisted. Setting addressStorageConsent=false through ordinary
preferences also clears the address. A non-null address without consent is
invalid. Public source metadata/health contains no address or geocoder result.

Verified2026-12-05 with a public office address:
[In-AKS production Gazetteer](https://aks.geoportaal.ee/inaks/inaadress/gazetteer),
[official April2026 manual](https://aks.geoportaal.ee/inaks/inaadress/js/pdf/et/in_aadress_developer_manual.pdf),
[current terms](https://geoportaal.maaruum.ee/docs/aadress/In-AKS_kasutustingimused.pdf).
Free open address data; attribution `Maa- ja Ruumiamet, In-AKS` is returned.
Terms cap one IP at5000requests/10min in Estonia or2500 abroad; Hommik reserves
a shared DB request budget conservatively below1200attempts/10min including
retries. The terms distinguish open data from copyrighted service software and
non-commercial free use; no permission to copy the service is inferred. This
school deployment uses only the JSON data. Private lookups are held only in a
bounded per-owner memory cache for10min; no address/coordinates in shared caches,
request URLs, analytics or logs. Only provider host health is durable.

Owner export `additionalData.schemaVersion` becomes22 and includes61 groups,
adding `questionnaire` (own answers/progress) and `loanSettings` (own saved loan).
Aggregate activity sketches have no per-user records and are not an export group.

## Frontend error reports

New endpoints, all under /api/v1. Exact strict schemas and complete
native/canonical/empty examples are in client-error-types.ts and
mocks/data/v36-client-errors.json. Contract/fixtures preceded implementation.

| Method/path              | Input                                                             | Success                 |
| ------------------------ | ----------------------------------------------------------------- | ----------------------- |
| POST /client-errors      | ClientErrorInput                                                  | 202 ClientErrorAccepted |
| GET /admin/client-errors | cursor?, limit=20 (1–100), from?, to?, kind?, version?, deviceId? | 200 ClientErrorPage     |

```ts
type ClientErrorKind = "render" | "unhandled-rejection" | "network" | "unknown";
type ClientErrorInput = {
  route: string; //1–2048; actual path or URL, sanitized to a declared template
  version: string; //max80; semver, 7–40 hex revision, "dev" or "unknown"
  kind?: ClientErrorKind; //default unknown
  errorName?: string; //max80; known names retained, other names become UnknownError
  deviceId?: string; //max150; never trusted without current authority
  message?: string; //max2000; accepted then discarded
  stack?: string; //max8192; accepted then discarded
  frames?: { file: string; line: number; column: number }[]; //max10
};
type ClientErrorFrame = {
  assetHash: string; //exact8-character Vite asset suffix, no filename/path/query
  line: number; //integer1–10,000,000
  column: number; //integer0–1,000,000
};
type ClientError = {
  id: string;
  routeTemplate: ClientErrorRoute;
  version: string;
  kind: ClientErrorKind;
  errorName:
    | "Error"
    | "TypeError"
    | "RangeError"
    | "ReferenceError"
    | "SyntaxError"
    | "ChunkLoadError"
    | "AbortError"
    | "UnknownError";
  frames: ClientErrorFrame[];
  userId: string | null;
  deviceId: string | null;
  deviceGeneration: number | null;
  createdAt: string;
};
type ClientErrorMeta = {
  updatedAt: string;
  stale: boolean;
  source: {
    id: "hommik:client-errors";
    type: "derived" | "mock";
    observedAt: string;
  };
};
type ClientErrorAccepted = ClientErrorMeta & {
  reportId: string;
  accepted: true;
};
type ClientErrorPage = ClientErrorMeta & {
  items: ClientError[];
  nextCursor: string | null;
  retention: { days: number; maxRecords: number };
};
type ClientErrorRoute =
  | "/"
  | "/ekraan"
  | "/uudised"
  | "/maailm"
  | "/turud"
  | "/turud/:symbol"
  | "/elekter"
  | "/salvestatud"
  | "/alusta"
  | "/seaded"
  | "/seaded/seadmed"
  | "/seo"
  | "/hommik"
  | "/signaalid"
  | "/kaart"
  | "/laanemeri"
  | "/riik/:iso2"
  | "/liikumine"
  | "/kodu"
  | "/automaatika"
  | "/households/invite"
  | "/connect/calendar/callback"
  | "/teavitused"
  | "/login"
  | "/registreeru"
  | "/mis-on-uut"
  | "/unustasin-parooli"
  | "/taasta-parool"
  | "/kinnita-email"
  | "/dev/motion"
  | "/admin"
  | "/admin/:section"
  | "/other";
```

The POST accepts anonymous reports. Cookie authority supplies userId; an optional
deviceId must currently belong to that user. Device bearer reports are scoped to
that exact display and its captured generation, including an unpaired generation0.
They require X-Hommik-Generation, which must equal the captured generation; a
foreign device claim returns403, a changed generation409. The7.2.12 local device
proxy forwards only its own reports with that generation header. Recheck authority
inside the insertion transaction. A report never grants account/device access.

Route query/hash, full URLs, dynamic ids, raw messages/stacks, function names,
arbitrary filenames, IP addresses, user agents, cookies and tokens are not stored
or sent to an external error provider. Frames retain only a bounded build-asset
hash and positions; unrecognised development filenames are omitted. Raw authored
error names are reduced to the enumeration above. Unknown routes become /other.
The optional frame file is1–512 characters. Explicit version syntax is
`major.minor.patch[-prerelease][+7–40hex]`, a7–40hex revision, dev or unknown;
numeric semver components are1–4 digits, prerelease1–24 letters/digits/dot/hyphen.

Intake is limited to10 requests/minute per IP and20/minute per authenticated
account/display, in addition to ordinary API limits. CLIENT_ERRORS_ENABLED defaults
true; disabling returns503 FEATURE_DISABLED. The diagnostics.client-errors
capability reports availability. CLIENT_ERROR_RETENTION_DAYS defaults14 (1–30);
CLIENT_ERROR_MAX_RECORDS defaults10000 (100–100000). Oldest records may be trimmed
earlier at that global per-origin bound. The existing privacy job purges expired
records. The real clock controls retention, timestamps, cursors and generations.

The GET requires a site administrator session. It excludes expired and foreign-mode
records, orders createdAt/id descending, and uses signed10min actor/filter/snapshot
cursors. Changing limit is allowed; filters/actor changes require a fresh page.
from/to are offset ISO instants, from≤to; kind/version/deviceId use the same bounds
as intake. Responses use private,no-store. Empty/stale/upstream/not-configured/slow
mock states apply to the GET; writes retain actual validation/outcomes.

ClientError stores only the projection above plus real/fixture provenance. Account
deletion cascades attributed reports; device deletion removes its pointer. Portable
export advances to21/59 groups with owner-only clientErrors. Anonymous reports are
not attached by a later login. No email, push, physical action or external telemetry
is triggered. Examples remain synthetic and are served only in explicit mock mode.

## Unified images and private assets

All image bytes use `GET /api/v1/img`. Public sources use an encoded `url`;
private assets use `assetId` and an opaque authenticated `token` obtained below.
Choose exactly one source. Optional w/h are integers1–2560; w defaults960.
fit is inside (default) or cover; cover requires both dimensions. format is
webp/avif. Binary requests without format negotiate these two formats using
Accept, defaulting to WebP. Metadata requests default to WebP and return a URL
with the resolved format/transform pinned. Resizing preserves aspect ratio for
inside and does not enlarge the source. All dimensions below describe real output.

New endpoints, all under /api/v1:

| Method/path                           | Input                                                         | Success                            |
| ------------------------------------- | ------------------------------------------------------------- | ---------------------------------- |
| GET /img                              | ImageQuery below                                              | 200 image/webp or image/avif bytes |
| GET /img/info                         | ImageQuery                                                    | 200 ImageInfo                      |
| GET /me/images                        | cursor?, limit=20 (1–100)                                     | 200 OwnerImagePage                 |
| POST /me/images                       | UploadImage                                                   | 201 ImageRecord                    |
| PATCH /me/images/:id                  | { label?: string, sharedWithDevices?: boolean }; at least one | 200 ImageRecord                    |
| DELETE /me/images/:id                 | no body                                                       | 204                                |
| POST /me/images/:id/url               | ImageLinkOptions plus optional deviceId                       | 200 ImageInfo                      |
| GET /devices/:id/images               | cursor?, limit=20 (1–100)                                     | 200 DeviceImagePage                |
| POST /devices/:id/images/:imageId/url | ImageLinkOptions                                              | 200 ImageInfo                      |

The /me routes require a cookie session. Device routes require that exact paired
display's captured credential/generation. Tokens in image URLs authorize bytes
and metadata only; they grant no account/device API access. All keys in response
types below are required. Strict Zod schemas and exact fixtures are added under
backend/src/api/image-types.ts and backend/src/mocks/data/v35-images.json before
route activation; binary fixtures are self-authored geometric images.

```ts
type ImageQuery = {
  url?: string; // absolute public HTTP(S), max4096 characters
  assetId?: string;
  token?: string;
  w?: number;
  h?: number;
  fit?: "inside" | "cover";
  format?: "webp" | "avif";
};
type ImageLinkOptions = {
  w?: number;
  h?: number;
  fit?: "inside" | "cover";
  format?: "webp" | "avif";
  expiresInSeconds?: number; //60–300, default300; always the real clock
};
type UploadImage = {
  contentType: "image/jpeg" | "image/png" | "image/webp" | "image/avif";
  contentBase64: string; // canonical base64, default max3MiB decoded
  label?: string; //0–100 characters, default empty
  sharedWithDevices?: boolean; //default false; explicit owner consent
};
type PrivateImage = {
  id: string;
  label: string;
  sharedWithDevices: boolean;
  width: number;
  height: number;
  bytes: number;
  contentType: "image/webp";
  blurhash: string;
  createdAt: string;
  updatedAt: string;
};
type ImageMeta = {
  updatedAt: string;
  stale: boolean;
  source: { id: "hommik:images"; type: "derived" | "mock"; observedAt: string };
};
type ImageInfo = ImageMeta & {
  image: {
    url: string;
    width: number;
    height: number;
    bytes: number;
    contentType: "image/webp" | "image/avif";
    blurhash: string;
    sourceUrl: string | null;
    private: boolean;
    expiresAt: string | null;
  };
};
type ImageRecord = ImageMeta & { image: PrivateImage };
type DeviceImagePage = ImageMeta & {
  items: PrivateImage[];
  nextCursor: string | null;
};
type OwnerImagePage = DeviceImagePage & {
  storage: {
    usedBytes: number;
    maxBytes: number;
    remainingBytes: number;
    imageCount: number;
    maxImages: number;
  };
};
```

Public requests use the existing pinned-DNS/public-address checks on every
redirect, bounded timeouts/retries and a real-origin cache. Safe SVG geometry is
rasterized; scripts, external resources, DTD/entities and unsupported active SVG
content are rejected. Upstream input is bounded to8MiB/25 million pixels.
SVG input additionally has a256KiB source limit,2,048 geometry nodes,32 levels
and1MiB expanded markup. Local geometry references are expanded with cycle checks.
Raster outputs are bounded to2MiB. Cache lifetime is6h, with failed-upstream stale fallback up to7d;
at most IMAGE_CACHE_MAX_ENTRIES (default128) public variants are retained. Mock
variants are isolated and never become a real-mode fallback. Missing/failed cold
sources return503. Metadata exposes original sourceUrl for publisher attribution.

Private uploads are static rasters. The service validates actual format/pixel
limits, applies orientation, strips metadata, normalizes to WebP with a maximum
2560-pixel edge and encrypts the stored bytes in ImageAsset using the existing
integration keyring and asset/owner-bound authenticated encryption. Original
upload bytes are discarded. No private variant is written into the public cache.
Keep INTEGRATIONS_KEY/INTEGRATIONS_PREVIOUS_KEYS with database backups.

Default owner limits are100MiB normalized bytes and500 assets, configured by
IMAGE_STORAGE_BYTES and IMAGE_MAX_ASSETS. IMAGE_MAX_UPLOAD_BYTES defaults3MiB;
IMAGE_UPLOADS_ENABLED defaults true; disabling it prevents new uploads while
retaining authorized reads/deletes/exports of stored assets.
Only this authenticated upload route accepts its bounded base64 JSON body above
the ordinary64KiB API limit. Authentication and upload rate limiting precede that
parser. Quota check/insertion serialize per owner. The server exposes actual
capacity/usage; no paid plan is inferred. Lists use descending createdAt/id
keysets, signed ten-minute cursors bound to account/session or device generation.
Device lists contain shared images only and omit private owner storage totals.

URL transforms are authenticated and cannot be changed after minting. Owner URLs
bind the issuing live session; display URLs bind the current owner, device id and
generation and require sharedWithDevices=true. Every image/metadata request
rechecks those database facts, including after loading/rendering a cached variant.
Logout/session revocation, unsharing, deletion, disabled accounts and device
transfer/reset invalidate the corresponding URLs. ExpiresInSeconds uses the real
security clock, including in development time travel. Private bytes/metadata,
management responses and signed URL responses use private,no-store; public
variants use public,max-age=900 with Vary:Accept. Binary responses include
X-Hommik-Stale and X-Hommik-Updated-At. No image credentials are logged.

New error codes: IMAGE_INVALID400, IMAGE_STORAGE_LIMIT409, IMAGE_LINK_INVALID403
and IMAGE_NOT_SHARED403. Missing assets use the existing NOT_FOUND404; missing
encryption/failed decryption and unsupported media retain their existing codes.
No error substitutes a placeholder into a real data path.

Capabilities add images.storage (user) and images.display (paired display), with
explicit missing-key reasons. limits.photoStorage reports limited/unavailable
capacity as { state: "limited"|"unavailable", value: number, unit: "bytes" };
unavailable has value0. limits.imageUpload is { maxDecodedBytes: number,
maxRequestBytes: number, maxImages: number, contentTypes: ["image/jpeg",
"image/png", "image/webp", "image/avif"] }. The existing photos capability continues to
describe the separate unimplemented scheduled photo scene. Asset APIs can be
used directly for image upload/gallery/display views. Existing scene enums and
demo preview actions remain unchanged.

Portable account export advances to schemaVersion20 with58 groups, adding
imageAssets: own image metadata plus stored normalized contentBase64. It exports
no encryption bytes, link tokens or another user's assets. Account/asset deletion
removes the encrypted database bytes by cascade. Public cache entries contain
public images only. No private filesystem cleanup is required.

Protected device proxy7.2.11 permits the new own-device JSON image routes and
image reads with its existing origin, size, captured-generation and response
fences. Signed URLs are short-lived online resources; frontend callers renew
them before expiry and handle revoked/offline states explicitly.

The verified BlurHash2.0.5 encoder is MIT-licensed; retain its copyright/permission
notice when distributing the package. [Upstream API](https://github.com/woltapp/blurhash/tree/master/TypeScript)
and [license](https://github.com/woltapp/blurhash/blob/master/License.md) were checked;
the npm registry reports MIT and58,793 unpacked bytes. Existing Sharp is reused.
Image rights and attribution follow the original publisher/owner; the proxy
preserves source URLs and grants no additional image rights.

API35 is specified first. Runtime/OpenAPI remain34 while full fixtures, storage
migrations and the implementation are prepared. No UI code is part of this work.

## Complete interface bundle (specified before implementation)

`GET /api/v1/i18n/:lang` requires a session or paired device; lang is et/en. No native query
parameters are accepted. The path language controls both payload and canonical
envelope; a supplied canonical lang must match it (400 otherwise). Canonical tz
retains its usual envelope semantics. Unsupported path languages return400.

Exact strict schemas: backend/src/api/i18n-types.ts. Exact complete fixtures for
both languages, the primary canonical response and CI coverage report:
backend/src/mocks/data/v34-i18n.json. Every key below is required.

```ts
type InterfaceBundle = {
  language: "et" | "en";
  messages: Record<string, string>;
  bundleVersion: string; // lowercase SHA256 of both sorted catalogues
  bundles: {
    core: { keys: number; hash: string };
    settings: { keys: number; hash: string };
    activity: { keys: number; hash: string };
    search: { keys: number; hash: string };
  };
  coverage: {
    complete: true;
    totalKeys: number;
    locales: {
      et: {
        translatedKeys: number;
        missingKeys: string[];
        invalidKeys: string[];
      };
      en: {
        translatedKeys: number;
        missingKeys: string[];
        invalidKeys: string[];
      };
    };
  };
  updatedAt: string;
  stale: boolean;
  source: { id: "hommik:i18n"; type: "derived" | "mock"; observedAt: string };
};
```

Messages retain existing core keys and add literal keys prefixed settings.,
activity. and search. Nested static copy uses dot-joined property paths; arrays
use their stable id instead of an index, e.g. search.pages.electricity.title.
Setting field ids retain their native dots, e.g.
settings.fields.energy.package.label. Treat these as literal dictionary keys.
Duplicate flattened keys fail validation. The existing /catalog/i18n also gains
the same complete key set; its legacy three-language query remains unchanged.

Bundles contain server interface strings, HTTP error/recovery labels, capability
text, fixed weather/data/outlook labels and setting/activity/search copy. Publisher
and user-authored text, proper names and content-language narration remain on
their resource DTOs. Metadata messages never include saved preferences or private
content. Adding/removing strings changes bundleVersion consistently for every
locale. updatedAt is the in-process catalogue observation time. The static server
cache contains public strings only. Native HTTP responses use private,max-age=3600.
Canonical responses use private,no-store because the envelope retains the caller's
resolved timezone, which can change with account preferences.

CI emits verification/i18n-coverage.json with identical-key checks, missing/invalid
keys per language and counts/hashes per bundle. Missing/blank text, replacement
characters, repeated question-mark encoding damage and key collisions fail CI;
no silent language substitution is used. Responses have empty missingKeys and
invalidKeys. Mock stale/upstream-error/not-configured/slow states are supported;
empty has no collection to remove and retains the bundle.

API34 is active after the contract/fixture commits. The generated registry and
client expose the path-language endpoint and the expanded existing catalogue.

## Unified search results (specified before implementation)

`GET /api/v1/search?q=&from=&to=&source=&limit=20&language=&resultCursor=`
retains all existing native fields and the four existing groups. It adds `source`
and `results` below. Limit remains1–100; language is the existing et/en content
language. Canonical lang/tz and Accept-Language select the interface locale.
Search requires no login; household results require a current user session.
Responses are private/no-store. No search request executes a command.

Exact schemas are backend/src/api/search-result-types.ts; exact native/canonical,
empty and result-variant fixtures are backend/src/mocks/data/v33-search.json.
All target and result objects are strict. Existing Article/group DTOs are unchanged.

```ts
type SearchResultBase = {
  id: string;
  title: string;
  description: string | null;
  capability: string | null;
  requiresLogin: boolean;
};
type SearchResult = SearchResultBase &
  (
    | {
        type: "article";
        target: { kind: "article"; articleId: string; url: string };
      }
    | { type: "stock"; target: { kind: "stock"; symbol: string } }
    | { type: "country"; target: { kind: "country"; iso2: string } }
    | { type: "stop"; target: { kind: "stop"; stopId: string } }
    | { type: "page"; target: { kind: "page"; pageId: string } }
    | {
        type: "setting";
        target: {
          kind: "setting";
          sectionId: string;
          fieldPath: string | null;
        };
      }
    | {
        type: "command";
        target: {
          kind: "command";
          command: "device.night-schedule";
          enabled: boolean;
          requiresDeviceSelection: true;
          requiresConfirmation: true;
        };
      }
    | {
        type: "household";
        target: {
          kind: "household";
          householdId: string;
          resource: "list" | "item" | "note" | "reminder";
          id: string;
          listId: string | null;
        };
      }
  );
type UnifiedSearch = {
  items: SearchResult[];
  nextCursor: string | null;
  locale: "et" | "en";
  selection: {
    kind: "current-view";
    size: number;
    perTypeLimit: 100;
    householdScanLimit: 500;
  };
  privateScope: { available: boolean; reason: "AUTH_REQUIRED" | null };
};
// Added fields on the existing Search response:
type SearchAdditions = {
  results: UnifiedSearch;
  source: { id: "hommik:search"; type: "derived" | "mock"; observedAt: string };
};
```

Use results.items for a new global-search UI. Pass results.nextCursor as
resultCursor, with unchanged filters/locale/authentication. Signed tokens expire
after ten real-clock minutes or the ranked selection/current memberships change
(400 INVALID_CURSOR). Limit may change. Canonical cursor/pageSize continue to
page the legacy top-level article items and are independent of resultCursor.
The unified selection contains at most100 best matches per result type; household
matching scans the500 most recently changed records of each supported resource
kind in currently joined, real-origin households. It is not an exhaustive
full-text archive. A first-page refresh includes new matches. Private content is
never put into the shared public-catalogue cache, and access is rechecked after
the read. Household descriptions omit tracking codes, calendar data and secrets.

Static page/setting/command labels and search terms cover both locales.
Setting hits come from the actual settings metadata, including field paths,
capability dependencies and section help. Publisher/company/stop/user-authored
text retains its original language; country names use the selected UI locale.
News from/source/date/content-language filters retain their existing meaning.
Pages use logical page ids; their frontend route mapping is in FRONTEND-TODO.md.
The two night-schedule intents only suggest enabling/disabling the existing
display schedule. They do not force immediate darkness. After device selection
and confirmation, read/merge/save its existing display-settings DTO, preserving
all sibling schedule fields and revision/generation fences. Availability still
comes from /capabilities and the actual operation's authorization.

API33 is active after the contract/fixture commit; OpenAPI and generated clients
include the additive result types and independent resultCursor parameter.

## Unified account activity (specified before implementation)

`GET /api/v1/me/activity?type=&from=&to=&cursor=&limit=20` requires the user's
cookie session. `type` is one of the item types below; omitted means all.
`from`/`to` are ISO8601 instants with offsets, inclusive, with from <= to.
Omitted from means30 days before the first request; omitted to means now.
Limit is1–100. The clock is real; this history does not create simulated actions.
Responses are private/no-store. Canonical media also supports lang/tz.

Exact schemas: backend/src/api/activity-types.ts; exact native/canonical and empty
fixtures: backend/src/mocks/data/v32-activity.json. Text6 retains both labels;
summary is original authorized user/source text, never translated or invented.

```ts
type ActivityType =
  | "automation"
  | "notification"
  | "parcel"
  | "invitation"
  | "device"
  | "home"
  | "calendar";
type ActivityPage = {
  items: {
    id: string; // stable source-prefixed key
    type: ActivityType;
    event:
      | "automation.finished"
      | "notification.created"
      | "parcel.saved"
      | "invitation.accepted"
      | "device.action"
      | "home.finished"
      | "calendar.created";
    occurredAt: string;
    title: Text6;
    summary: string | null;
    outcome: "succeeded" | "failed" | "cancelled" | "pending" | null;
    target: {
      resource:
        | "automations"
        | "notifications"
        | "parcels"
        | "households"
        | "devices"
        | "integrations"
        | "calendars";
      id: string;
    };
  }[];
  nextCursor: string | null;
  snapshotAt: string;
  coverage: {
    payments: { available: false; reason: "NOT_IMPLEMENTED"; message: Text6 };
    parcelMovements: {
      available: false;
      reason: "NO_VERIFIED_FREE_API";
      message: Text6;
    };
    deviceUpdates: {
      available: false;
      reason: "NO_VERIFIED_HISTORY";
      message: Text6;
    };
  };
  updatedAt: string;
  stale: boolean;
  source: {
    id: "hommik:activity";
    type: "derived" | "mock";
    observedAt: string;
  };
};
```

Items sort by occurredAt descending then id descending. Signed ten-minute
cursors bind user/session, locale/timezone, filters, initial time bounds and
current household memberships/device ownership generations. Changing those
requires refreshing the first page (400 INVALID_CURSOR). Limit may change.
Deleted source records disappear; late writes require a first-page refresh.
The upper time bound is fixed, not a retained database transaction snapshot.

Sources are completed automation/home actions, owned notifications, saved
parcel bookmarks, accepted invitations sent by this user in a current household,
current-generation owned device commands and completed calendar creation records.
An automation's underlying home command is excluded to avoid duplicate entries.
Household notification/bookmark access is rechecked against current membership;
device generation/ownership is checked before returning any related history.
No tracking codes, invite addresses/tokens, integration payloads, notification
data blobs, calendar descriptions or raw errors are returned. Existing market
notification licence redaction applies. Titles describe recorded actions only:
device.action is a command record, not proof of an installed update; parcel.saved
is a bookmark, not an observed carrier movement. No payment records exist.
Real mode reads real-origin domain records only and never falls back to fixtures.
Mock/scenario mode uses the same service with isolated seeded records; empty,
stale, error-upstream, error-not-configured and slow states are supported.

API32 is active after the contract/fixture commit. The generated OpenAPI and client
include this route; exact responses continue to use the schemas above.

## Settings metadata (specified before implementation)

`GET /api/v1/settings/schema?scope=all|user|device&cursor=&limit=20` is public. The
default scope is `all`; limit is 1–100. It describes supported cloud settings and their defaults; it never returns
the current account/device's values. Read those from the declared read operation
and use `/capabilities` for the current actor's actual availability. Metadata does
not authorize a write, select a device, grant consent or execute a command.

The exact response schema is `settingsCatalogueSchema` in
`backend/src/api/settings-schema-types.ts`; exact representative JSON is in
`backend/src/mocks/data/v31-settings-schema.json`. All keys below are required,
including nullable keys. Objects reject unknown keys, except JSON Schema nodes
and JSON values. `Text6 = { et, en }`, each a nonempty string.

```ts
type SettingsCatalogue = {
  schemaVersion: 1;
  items: {
    id: string;
    scope: "user" | "device";
    title: Text6;
    help: Text6;
    capability: string | null;
    read: {
      method: "GET";
      path: string;
      operationId: string;
      mediaType: "application/json";
      valuePath: string;
    };
    write: {
      method: "PUT" | "PATCH" | "POST";
      path: string;
      operationId: string;
      mediaType: "application/json";
    };
    fields: {
      path: string;
      label: Text6;
      help: Text6;
      type: "string" | "number" | "integer" | "boolean" | "array" | "object";
      nullable: boolean;
      default: JsonValue;
      allowedValues: JsonValue[] | null;
      valueLabels: { value: JsonValue; label: Text6 }[];
      minimum: number | null;
      maximum: number | null;
      maxLength: number | null;
      maxItems: number | null;
      pattern: string | null;
      unit: string | null;
      capability: string | null;
      sensitive: boolean;
      dependsOn: { path: string; equals: JsonValue }[];
      options: {
        path: string;
        operationId: string;
        valueField: string;
        labelField: string;
        mediaType: "application/json" | "application/vnd.hommik.v2+json";
        itemsPath: string;
        searchParam: string | null;
        filters: { field: string; valueFrom: string }[];
        unique: true;
      } | null;
      inputSchema: JsonObject;
    }[];
  }[];
  nextCursor: string | null;
  updatedAt: string;
  stale: boolean;
  source: {
    id: "hommik:settings-schema";
    type: "derived" | "mock";
    observedAt: string | null;
  };
};
```

Paths in read/write/options are `/api/v1/...` templates with `{id}` for an owned
device. read.valuePath and options.itemsPath are JSON Pointers, with an empty
pointer meaning the response root. This identifies wrappers such as `/settings`
without guessing. A field path is relative to that write body, using dots for nested
objects. `valueLabels` supplies human-readable labels for enumerated choices;
machine identifiers remain unchanged. Option URLs may include fixed query
parameters such as collection=categories; preserve them when adding a search or
cursor parameter. Options identify their response media type,
collection pointer and optional search parameter. Filters compare an option field
with the current form value at valueFrom; unique deduplicates by valueField (for
example operators shared by multiple tariff rows). Arrays/objects carry their complete input
JSON Schema in `inputSchema`; nested editable properties may also carry
`x-hommik-label` and `x-hommik-help`, both Text6, for their child controls, plus
`x-hommik-value-labels` with the same shape as valueLabels for nested choices.
The UI must preserve unedited siblings when replacing an array. This is metadata,
not a replacement for server validation of dates, catalogue ids, relationships,
consent, permissions, revision/generation fences or cross-field constraints.
`sensitive:true` requires a deliberate UI action; defaults are never consent.

The catalogue covers the nine canonical preference sections, reading-history
privacy, email categories, push categories/quiet hours, analytics consent,
forecast notices and owned-device display/analytics settings. Device analytics
inherits the owner's consent: its device endpoint is read-only, and this owner
settings catalogue binds both its read and write to the owner-authenticated
account endpoints. The separate device reader still requires the device token.
There is no independent
device-consent toggle. Bindings describe the default JSON DTO and its native
input units; choosing canonical writes instead requires the published canonical
input DTO. Read-only fields
(versions, revisions, availability, timestamps, account ids) and duplicate legacy
preference aliases are omitted. Energy defaults remain Elektrilevi/Võrk2,
25A/three-phase, spot, zero seller margin and VAT shown. Dynamic options point to
the existing authoritative catalogues; no provider values are invented. The
persisted preference language enum and all metadata help use `et|en`. Additional
languages require complete catalogues and a documented contract change.

Items are setting sections ordered by stable section id. Cursors are signed,
bind the scope and definition/default snapshot, and reject tampering or changed
definitions with400 `INVALID_CURSOR`. Follow nextCursor to obtain the complete
catalogue; nested field/choice arrays are finite metadata definitions.

Metadata caches for five minutes, with a matching last successful catalogue
allowed for up to24h as `stale:true` after a database/catalogue read failure. With
no valid catalogue, return503 `UPSTREAM_UNAVAILABLE`; never fill missing real
defaults with fixture data. Responses support the existing canonical media type
and GET-only development clock/scenarios. Unsupported scenario combinations keep
ordinary results; `empty` clears items/cursor, `stale` marks freshness, configured
error states return their documented503, and `slow` delays three seconds.
Mock mode uses the same schema/default producers over its explicit seeded DB.
Contract31 registers this endpoint after the qualified API30 Phase2 gate. Native
and canonical examples include the complete16-section/87-field mock catalogue.
HTTP responses are private/no-store because pagination cursors bind the actor;
the five-minute cache described above is server-side.

## Mock contract audit (specified before implementation)

The ordinary `scripts/audit.ts` remains a real-mode audit by default and refuses
fixture databases. Its additive `--mode=mock` is accepted only with
`NODE_ENV=test`, `MOCK_MODE=true` and a matching hash-bound
`TEST_DATABASE_ISOLATED`; server health must independently report mock mode.
It is not a switch for auditing an arbitrary live/demo database. Optional
`--scenario=<DevelopmentScenario>` exercises one state through the existing
authorized workflows. Mutations receive that header without bypassing their
ordinary validation or repeating writes. Read setup uses the ordinary snapshot
to obtain real ids/cursors, then checks the selected state in native/canonical
companion requests. Genuine errors and declared unsupported combinations remain
authoritative; simulated upstream errors apply only after a successful read.
SSE checks typed frames or the explicitly empty comment-only connection state.

`npm run audit:scenarios` owns a fresh isolated database and loopback HTTP app,
seeds the actual demo/fixture producers and runs these workflows for all eleven
states. `--scenario=<DevelopmentScenario>` limits a troubleshooting run to one
state; `--scenario=baseline` first checks the ordinary mock workflows. Each state
gets a new HTTP app/rate-limit context, with the same API and
service modules used by `dev:mock`. The test harness does not enable physical
devices, outbound mail/push, provider writes or live ingestion. Reports retain
the endpoint/status/count/newest/stale/latency/schema table, mode, scenario and
representation. Failed and partial runs remain failures. This verifies HTTP
contract parity; the separate clean-checkout `dev:mock`/browser rehearsal remains
the Phase 4 acceptance gate. No endpoint or response shape changes.

## Development fleet simulator (specified before implementation)

This local CLI uses the existing device API; no endpoint/DTO changes. From
`backend`, run `npm run device:simulate -- --base=http://127.0.0.1:3102
--count=3 --pair=mari@hommik.example --once`. Exact CLI cases are in
[v30-device-simulator.json](backend/src/mocks/data/v30-device-simulator.json).

Options: `--base` is an HTTP(S) origin (no credentials/path/query/fragment),
defaulting to the configured local API port; `--count` is 1–100, default 1;
`--interval` is 5–3600 seconds, default 30; `--once` runs one complete cycle;
`--pair` is one of the five public demo persona emails. Unknown/duplicate
arguments are errors before any request. Production execution is refused.

Auto-pair is restricted to a loopback mock server whose authenticated
`GET /demo/catalog` confirms the selected demo profile. Real-server refusal
precedes registration; non-demo mock refusal precedes registration after an
owned demo login is logged out. No ordinary user's password or device is used.
Without auto-pair the CLI prints the existing expiring pairing code/link and
waits for pairing while sending heartbeats. Server rate limits and capabilities
remain authoritative; 429 honors Retry-After rather than bypassing limits.

Each cycle sends a heartbeat, reads the actual authorized feed and records
`scene.shown` for at most one returned scene, with no claimed viewing duration.
Unknown hardware measurements are null. No relay, diagnostic, update, billing
or hardware command is executed or acknowledged. Empty/error feeds do not
produce invented engagement. Current ownership generation is checked across
heartbeat/status/feed snapshots; a mismatch skips engagement and refreshes on
the next cycle. Fleet work is bounded to four concurrent devices.

Credentials persist in private atomic files under ignored
`backend/var/device-simulators/`, namespaced by server and chosen persona.
Restarting reuses existing devices; a smaller count does not delete extra
devices. The old `var/device-simulator.json` is preserved and may be adopted for
a single manually paired simulator. Tokens/cookies/passwords never enter logs.
SIGINT/SIGTERM aborts requests/waits and logs out only the CLI-owned session;
simulator registrations remain available for the next run and fleet UI.

## Explicit development scenarios (specified before implementation)

Concrete static paths take precedence over parameter paths when resolving the
development policy. For example `/markets/heatmap` uses its own policy rather
than `/markets/:symbol`, and `/me/automations/savings` uses its own policy rather
than `/me/automations/:id`. Exact resolution regressions are specified in
[v30-scenario-routing.json](backend/src/mocks/data/v30-scenario-routing.json).

`GET /auth/me`, `GET /me/preferences` and `GET /me/feature-flags` use the
ordinary authenticated result for `error-upstream` and
`error-not-configured`. Their policy carries the reason
`Session and preference reads have no upstream source`. They support `slow`.
The feature-flag read also supports `stale`.

`X-Hommik-Scenario` selects one of the following read fixtures in explicit
non-production mock/demo mode only:

```ts
type DevelopmentScenario =
  | "empty"
  | "stale"
  | "error-upstream"
  | "error-not-configured"
  | "slow"
  | "breaking-news"
  | "negative-prices"
  | "no-tomorrow-prices"
  | "offline-device"
  | "subscription-lapsed"
  | "night-mode";
type ScenarioPolicy = {
  operation: string; // METHOD /actual/OpenAPI/path/{parameter}
  scenarios: DevelopmentScenario[];
  emptyFields: string[];
  unchangedReason: string | null;
};
```

The exact operation matrix is
[development-policies.json](backend/src/api/development-policies.json), covering
all current OpenAPI operations. Each operation publishes this policy as
`x-hommik-development` and documents the optional header when applicable. New
operations must receive an explicit policy before implementation. Unsupported
combinations return the ordinary authorized result. Mandatory identities,
configuration/protocol objects, binary payloads, privacy exports and operational
probes cannot be emptied by guessing fields. Operational probes always retain
actual health. Mutations ignore scenarios, including invalid headers.

All controls are ignored in real mode and production. Invalid enabled read
controls return 400 `VALIDATION_ERROR`. Successful selection is echoed in
`X-Hommik-Scenario`, which is exposed through CORS and included in `Vary` for
enabled reads. Selection does not assert that a conditional fixture matched.
Apply authentication, ownership, permissions, input validation, feature flags
and actual error responses normally. JSON transformations run only on a valid
successful read and must themselves validate against the published schema.
They never change a completed write into a simulated failure or success.

Both JSON representations retain their ordinary validation, including signed
cursor checks, before simulation. Canonical views keep the published resource,
Money, locale/timezone and source shapes. Empty canonical pages clear their
declared collections and next cursors after validation; missing forecast dates
come from the complete native snapshot, not only its visible page. Changing a
scenario/clock should reset frontend pagination. Exact canonical state examples
are in [v30-scenario-resources.json](backend/src/mocks/data/v30-scenario-resources.json).

| State                  | Exact read behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `empty`                | Clear the matrix's root collection fields, reset `nextCursor` to null and collection counts to zero. Price collections also clear `current`/`cheapestWindow` and become unavailable. Forecast slots also report their missing delivery dates. Search groups keep their identities with empty items, zero totals and `match:"none"`. Other mandatory resource fields remain.                                                                                                                   |
| `stale`                | Mark eligible freshness booleans true; eligible aggregate `ok` sections become `stale`. Literal fresh-only metadata stays unchanged. Preserve source observation timestamps.                                                                                                                                                                                                                                                                                                                  |
| `error-upstream`       | After a valid successful authorized JSON read, return 503 `{error:{code:"UPSTREAM_UNAVAILABLE",message:string}}`. Existing errors retain their actual status/code.                                                                                                                                                                                                                                                                                                                            |
| `error-not-configured` | Same boundary, using 503 `NOT_CONFIGURED`. Messages use existing two-language error localization.                                                                                                                                                                                                                                                                                                                                                                                             |
| `slow`                 | Delay an eligible read by 3,000 ms before route work. Cancellation clears the timer. The real application response budget starts after the injected delay; upstream attempt limits remain.                                                                                                                                                                                                                                                                                                    |
| `breaking-news`        | Mark the first existing visible event object `isBreaking:true`, `importance:95`. Preserve article ids, source texts, outlet counts, country and curation/user filters. No event is invented when the visible selection is empty. Article DTOs do not acquire a breaking field.                                                                                                                                                                                                                |
| `negative-prices`      | Use the declared -50 EUR/MWh mock spot fixture before normal final-price/quantile conversion. Respect spot/fixed contracts, margins, dated fees, network periods and VAT. Planner/digest/display reads share that scoped calculation. Forecast medians become -50 while retaining their original lower/upper spreads; official mock observations become -50 before merging. Official/forecast source labels retain their meaning within the mock dataset. Missing model dates remain missing. |
| `no-tomorrow-prices`   | Tomorrow's electricity is unavailable with empty prices/current/window. Today's read remains ordinary. Forecast merging omits tomorrow's official mock observations and may retain model forecasts. No persisted prices are removed.                                                                                                                                                                                                                                                          |
| `offline-device`       | Existing device DTOs show `offline:true` and a last-seen instant 30 real minutes ago. Preserve owner, pairing state, generation, tokens, settings revisions and stored health. No heartbeat row changes.                                                                                                                                                                                                                                                                                      |
| `subscription-lapsed`  | Only the private demo catalogue's `billing.subscription` preview changes to `status:"lapsed"`, `nextBillingAt:null`. Real billing remains `NOT_IMPLEMENTED`; capabilities/entitlements are not fabricated.                                                                                                                                                                                                                                                                                    |
| `night-mode`           | Existing display-settings views show the declared dimmed night fixture and brightness. If no explicit `X-Hommik-Now` was supplied, use 23:30 Tallinn time on the current mock day and echo that business clock. Explicit clocks win. Preserve stored settings, revisions and hardware.                                                                                                                                                                                                        |

The supported domain reads are conditional on existing visible data and actual
configuration. Fixtures are cloned per request. Scenario/clock-dependent
display plans use separate namespaces; controlled digests remain ephemeral.
No transformed prices, models, preferences, events or heartbeat observations
enter ordinary caches/history. Exact illustrative JSON and typed stream frames
are committed first in
[v30-scenarios.json](backend/src/mocks/data/v30-scenarios.json).

### Scenario SSE transport

`GET /stream?scenario=<DevelopmentScenario>` selects the same state for clients
that cannot set headers. When both query and header are present they must agree.
The query parameter is stripped before ordinary route validation, including in
real/production mode where its value is ignored. The enabled header/query uses
the shared enum. The SDK includes scenario and business-clock settings in its
subscription/checkpoint scope; changing either requires a fresh scope.

Supported stream states are declared in the same matrix. `empty` yields only
connection/25-second heartbeat comments, except mandatory ownership controls.
`device.paired`/`device.unpaired` retain their existing recipient/generation
checks and may deliver or close/rescope any scenario stream. Session revocation
always closes it. `stale` can replay a typed stale AAPL
price fixture when that symbol is subscribed; `breaking-news` replays an
eligible visible event; `negative-prices` signals the mock electricity snapshot.
No matching fixture means heartbeat-only delivery. Other domain states use
ordinary stream behavior and their declared REST views. Error states return
their 503 before opening SSE, after session/cursor/input checks. `slow` adds the
declared connection delay.

Synthetic durable frames keep the existing numeric `Last-Event-ID` protocol and
real retention timestamps. Their origin is
`fixture:scenario:<scope-hash>`, where scope binds scenario, clock, authenticated
user or device/generation, symbols and viewport. Normal subscribers exclude
these origins. Replay from a different/expired scope returns the existing 409
`STREAM_CURSOR_EXPIRED`; no silent reuse of another scenario's checkpoint.
Real startup rejects all fixture-prefixed origins. Broker fan-out preserves
origin, recipient, generation and feature checks. Scoped fixture streams do
not mix ordinary position/unread snapshots into their selected synthetic state.

## Request-local development clock (specified before implementation)

`X-Hommik-Now: 2026-12-24T07:30:00+02:00` is an optional header on
`GET /api/v1/*` requests. It is enabled only with `MOCK_MODE=true` and
`NODE_ENV!=production`, through the explicit mock/demo launcher. Real mode and
production ignore it, including invalid values. Mutations ignore it. Enabled
reads require an ISO 8601 instant with an explicit offset, year 2000–2100;
invalid input returns the existing 400 `VALIDATION_ERROR` envelope. A query's
explicit `date`, `from` or `to` retains precedence over a default business date.

The accepted instant is echoed as normalized UTC in the `X-Hommik-Now` response
header, included in CORS exposed headers and `Vary`. It is stored in request-local
context, including after canonical `lang`/`tz` negotiation. Concurrent requests
and ordinary requests cannot inherit it. Native JSON keeps its existing calendar
zone; canonical `tz` retains its existing IANA-zone override.

The clock changes business dates and time-of-day decisions in name days,
holidays, calendar agendas, daily digests, electricity day/current-slot selection,
the forecast query range and display scene ordering. It does not change session
or account-token validity, request timeouts, rate limits, job/worker leases,
cache TTLs, signed cursor validity, SSE retention, ownership generations,
freshness timestamps, device owner leases or recorded engagement timestamps.
It does not rewrite publisher dates or invent historical weather observations.
An unavailable stored forecast date remains explicitly missing.

Clocked mock electricity reads replay the isolated database's latest seeded
EE daily price curve onto the requested local day in memory, using consecutive
real UTC slots between its local midnights. DST days therefore contain 23 or
25 hours. The fixture publication time is 14:00 `Europe/Paris`; clocked tomorrow
is unavailable before that time and available afterwards when a seeded curve
and dated tariffs exist. This is a declared mock rule, not a guarantee of actual
Nord Pool publication. All network components/fees/VAT still use the slot's
actual requested date. Missing dated tariffs return `TARIFF_UNAVAILABLE` rather
than using today's rate. Replayed prices never enter price history, normal
caches, jobs, notifications or SSE publication.

Clocked digests and computed holiday calendars are ephemeral. Clocked display
plans use a separate clock-specific cache namespace, preserving the existing
ownership, revision, real-time expiry and generation checks; ordinary requests
cannot select them. No authentication, authorization or input validation is
bypassed. Response JSON shapes are unchanged. Generated OpenAPI documents this
header and the clock's applicability; exact native examples precede runtime in
[v29-clock.json](backend/src/mocks/data/v29-clock.json).

## Frontend demo runtime (specified before implementation)

This increment specifies the isolated demo seed and its read-only preview API.
The seed and preview runtime implement this contract-first specification.
The v30 scenario increment is specified above before runtime. The v29 clock
runtime follows its specification below.

### Bounded device-feed reads (specified before implementation)

`GET /devices/:id/feed` retains its existing native/canonical shapes and request
deadline. Cold thumbnail preparation has one 150 ms wait budget for the selected
news batch; existing media concurrency/timeout rules remain. A missing thumbnail
stays null while its real-image cache may warm. Optional scene providers have
an independent 2.5 s wait budget. A failed/timed-out scene is omitted and the feed
is stale; other available real scenes still return. No fixture or invented scene
replaces a failed provider. Late results cannot mutate the returned/saved plan.

Partial or image-pending plans expire from the server cache after at most 60 s,
so recovery can appear on a subsequent fetch. Owner/generation, preference,
display-setting, curation, feed and feature revisions remain authoritative on
both cached and newly built responses. In-flight work is scoped to the captured
owner/generation. Short links are stored with the corresponding plan only after
the ownership check. No upstream or HTTP deadline is increased.

Exact stale native/canonical examples are
[v28-device-feed-bounds.json](backend/src/mocks/data/v28-device-feed-bounds.json).
The audit must continue after a failed/empty feed, retaining the failed row and
using explicit negative probes for scene-dependent operations; it must not parse
an error as a successful feed or accept an unexpected server status.

## Demo launcher and persistence

`npm run seed:demo` creates or updates an isolated
`backend/var/demo/demo.db`. `npm run dev:mock -- --demo` serves it on port 3102
unless `PORT` is explicitly supplied. The existing plain `dev:mock` remains the
ordinary fixture runtime. All fixture HTTP serving still requires `dev:mock`.

Both launchers refuse a resolved production environment before database/client
commands. They pin `MOCK_MODE=true`, disable live ingestion/outbound delivery, and never
accept an arbitrary database URL. `DEMO_MODE` defaults false and requires mock
mode plus the owned demo path. A stable ignored secret file keeps local sessions
and encrypted integration fixtures usable across restarts. It is not a public
fixture. A demo-ready marker makes ordinary restarts preserve user edits; only
the explicit seed command updates named seed records. Do not remove unrelated
records or reuse a real database.

Existing mock home-action, home-refresh, automation-planning and household
workers remain active so explicit mock interactions complete. They use fixtures
and do not contact providers; `JOBS_ENABLED=false` does not disable that existing
mock-worker exception. Periodic refresh idempotency is scoped to the user,
integration and 30-second bucket, so two integrations cannot suppress each other.
The JSON response shapes are unchanged by this internal key correction.

Five independent logins resolve the requested persona count:

| Email                | Persona                                        | Site role |
| -------------------- | ---------------------------------------------- | --------- |
| mari@hommik.example  | Family owner                                   | user      |
| juri@hommik.example  | Family member                                  | user      |
| liis@hommik.example  | Family member                                  | user      |
| kati@hommik.example  | Single person                                  | user      |
| admin@hommik.example | Organisation owner and demo site administrator | admin     |

The shared development password is `Hommik-demo-2026!`. Organisation membership
alone grants no site-admin access; the last account has both explicit roles.
Technical fixture users are disabled for login. Three personal devices mean two
paired devices and one unpaired device; five additional screens belong to the
organisation. Device credentials stay private to the simulator/seed process.

## Explicit missing-domain previews

The current backend does not implement private photo, solar-setup, loan,
support-ticket, RMA, referral, subscription or organisation-management APIs.
Their existing `NOT_IMPLEMENTED` capabilities remain honest. An explicitly
marked, account-scoped demo catalogue will let the frontend build previews for
these modules. It cannot claim real CRUD, payments, production photo privacy or
support delivery. Do not enable a capability merely because a seed record exists.

New operation: `GET /demo/catalog` (session required). Available only
with `DEMO_MODE=true`, mock mode and the owned isolated demo database; return the
normal `404 NOT_FOUND` elsewhere, including production. A normal mock runtime
without the demo opt-in also returns 404. Return only the signed-in seed
account's immutable preview snapshot, never arbitrary user data or a different
person's catalogue. Missing snapshots return 404. Device bearer credentials do
not replace the required user session. Set `Cache-Control: private, no-store`.

Exact native types (all object keys strict; timestamps ISO 8601 with
offset; all monetary amounts finite):

```ts
type DemoMoney = {
  amount: number;
  currency: "EUR";
  unit: "EUR";
  incVat: boolean | null;
};
type DemoPreview<Id, Data> = {
  id: Id;
  preview: true;
  actionable: false;
  unavailableReason: "NOT_IMPLEMENTED";
  data: Data;
};
type DemoModule =
  | DemoPreview<
      "solar.setup",
      {
        setup: {
          capacityKwp: number;
          tiltDegrees: number;
          azimuthDegrees: number;
          lat: number;
          lon: number;
        } | null;
        hourly: {
          from: string;
          to: string;
          productionKwh: number;
          suggestion: "use" | "store" | "sell";
        }[];
      }
    >
  | DemoPreview<
      "loan",
      {
        loan: {
          balance: DemoMoney;
          marginPercent: number;
          referenceEuriborPercent: number;
          euriborTenorMonths: 3 | 6 | 12;
          remainingMonths: number;
          resetDate: string;
        } | null;
        monthlyPayment: DemoMoney | null;
      }
    >
  | DemoPreview<
      "photos",
      {
        items: {
          id: string;
          title: string;
          width: number;
          height: number;
          mimeType: "image/webp";
          dataUrl: string;
        }[];
      }
    >
  | DemoPreview<
      "support.tickets",
      {
        items: {
          id: string;
          subject: string;
          status: "open" | "waiting_customer" | "resolved";
          createdAt: string;
          updatedAt: string;
          messages: {
            id: string;
            author: "customer" | "support";
            text: string;
            createdAt: string;
          }[];
        }[];
      }
    >
  | DemoPreview<
      "support.rma",
      {
        items: {
          id: string;
          deviceId: string | null;
          serialSuffix: string;
          status:
            | "requested"
            | "approved"
            | "received"
            | "replacement_sent"
            | "closed";
          createdAt: string;
          updatedAt: string;
        }[];
      }
    >
  | DemoPreview<
      "referrals",
      {
        code: string | null;
        joinedCount: number;
        rewardMonths: number;
      }
    >
  | DemoPreview<
      "billing.subscription",
      {
        status: "active" | "lapsed" | "not_configured";
        plan: "demo" | null;
        nextBillingAt: string | null;
      }
    >
  | DemoPreview<
      "organization.management",
      {
        organization: {
          id: string;
          name: string;
          role: "owner" | "admin" | "editor";
          screenIds: string[];
        } | null;
      }
    >;
type DemoCatalogue = {
  demo: true;
  profile: { userId: string; kind: "family" | "single" | "organization-admin" };
  items: DemoModule[];
  nextCursor: null;
  updatedAt: string;
  stale: false;
  source: { id: "hommik:demo-catalog"; type: "mock"; observedAt: string };
};
```

The catalogue is a bounded nine-module selection, not an unbounded activity
history. Canonical representation uses the standard Contract 27 resource
envelope and explicit Money objects without converting their values again.
Generated abstract WebP `dataUrl` values contain no people, uploads, credentials
or remote URLs. They are demonstration assets, not an implementation of private
photo storage. The existing real capabilities continue to report each missing
domain as unavailable. All previews are read-only and have no corresponding
simulated write/side effect.

The ninth module is an explicit parcel-status preview. The real parcel API stays
a manual tracking-code bookmark, with `automaticTracking:false` and
`NO_VERIFIED_FREE_API` provider metadata. No status is fabricated for a real
parcel. Add this branch to `DemoModule`:

```ts
type DemoParcelPreview = DemoPreview<
  "parcels.tracking",
  {
    automaticTracking: false;
    reason: "NO_VERIFIED_FREE_API";
    items: {
      id: string;
      label: string;
      carrier: "omniva" | "dpd" | "smartposti";
      status:
        | "created"
        | "in_transit"
        | "out_for_delivery"
        | "ready_for_pickup"
        | "delivered"
        | "returned"
        | "exception"
        | "unknown";
      updatedAt: string;
    }[];
  }
>;
```

Exact module fixture: [v28-demo-parcels.json](backend/src/mocks/data/v28-demo-parcels.json).
The final catalogue contains the eight modules above plus this ninth module.
It is a development preview id, not a claim that automatic parcel tracking is
implemented or available. Every defined status is represented in the fixture.

Exact mock response: [v28-demo-catalog.json](backend/src/mocks/data/v28-demo-catalog.json).
Its 640×360 abstract WebP is generated locally and checked for format, size and
absence of EXIF. The demo loan payment uses a declared synthetic 4.9% annual
interest assumption (3.25% Euribor plus 1.65% margin), 288 months and €134,000
principal: €792.13/month. It is an illustrative fixture, not a quoted live rate.

## Contract 27 foundation

### Stored story/event reads during projection work (specified before implementation)

GET /news/stories and GET /events read the stored projection. They do not acquire a writer lease, backfill geotags, cluster articles or synchronize events as part of a request. The digest's stories section uses the same stored read. Startup, scheduled ingestion and explicit administrative jobs retain those producer operations and their shared ownership lease. A held or abandoned lease must not make a read wait for the lease timeout. Existing authorization, active-source, origin, curation, user-audience and per-user saved-article checks still apply to every read; no serialized private response is shared between users.

The JSON shapes are unchanged. updatedAt is the last successfully completed projection timestamp (or the newest stored projection row when migrating an existing database without a completion marker). stale is true when the marker is missing/invalid, over15min old, the producer lease is present, newer active-source input has arrived, or upstream feed health is stale. An empty stored projection is an empty collection with stale:true until a producer records its first successful completion; no article/event is synthesized. Completion markers are origin-separated real/fixture metadata in ApiCache and are written only after successful projection commits. A failed producer keeps the previous marker and stored rows. The news-events map layer consumes the same stored events and propagates projection freshness instead of synchronizing stories during a viewport request. Genuine database unavailability still returns the documented service error.

Mapping valid stored events into GeoEvent remains allowed while their projection is stale. This is a derived view of cached observations, keeps each event's original timestamps and source URL, and does not record a fresh upstream success. Its returned collection stays stale. The generic external-provider rule against overwriting persisted observations from a stale upstream response remains in place for the other layers.

Exact native/canonical stale responses are [v27-projection-reads.json](backend/src/mocks/data/v27-projection-reads.json). These are explicit mock/test fixtures; real requests use stored real observations. Existing event identities, ranking, pagination, money, language, timeline, SSE payloads and producer lease exclusion rules are unchanged. No new endpoint, provider or delivery action is introduced. Additive database indexes support story/origin/publication joins and origin/fetch-time freshness queries on both providers; no rows are reset. Event pages hydrate article references in one batch, retain per-user saved flags and article ordering, and recheck current visibility before returning the page. Explicit mock assembly publishes its completed stored fixture projections after all fixture writes, preserving the dedicated coverage/summary examples.

Real-mode projection producers select real-origin articles. Stored story/event reads also exclude a story with any non-real article, so a contaminated or mixed-provenance projection is quarantined rather than partially trusted. Direct event lookup returns the existing404 EVENT_NOT_FOUND for such a projection; lists omit it. The news-events map layer uses the same rule. Mock mode and fingerprinted isolated test databases retain their explicit fixture behavior. The exact empty list/canonical derived-source state is included in the projection fixtures; no fixture article becomes a real observation.

### Canonical monetary request bodies (specified before implementation)

Send `Content-Type: application/vnd.hommik.v2+json` to the operations in [inputs.json](backend/src/api/conventions/inputs.json). The body is the typed input object, without a Resource envelope. Accept independently selects the response representation; use the canonical Accept header for Resource responses. Existing application/json bodies, default SDK functions and V2 response helpers retain their original input types and behavior. New generated Money-suffixed functions/hooks and rawMoney use the canonical body and response media types and pin both headers. These helpers are additive; a request is never retried automatically.

All declared money inputs use `{amount:number,currency:string|null,unit:string,incVat:boolean|null}` with the exact field mapping, bounds, units, factors and VAT flags in money-rules.json / inputs.json. Null monetary fields remain null. Numeric percentages remain numbers: tariff unit `%` uses a numeric value. EUR electricity thresholds use c/kWh; seller margin/fixed contract and operator tariffs exclude VAT, final-price thresholds include VAT. Network fixed/per-amp monthly rates exclude VAT; their corresponding canonical response metadata is corrected from unknown to false without changing amounts or calculations. Portfolio buyPrice retains the quote unit; its Money currency must equal the sibling currency. Supplying buyPrice requires currency, including partial portfolio updates; an update without buyPrice keeps currency optional. No FX conversion, rounding or new price calculation occurs at this boundary. Unsupported/inconsistent metadata or mixed legacy/canonical field aliases is400 VALIDATION_ERROR. The original source Zod validation and all authorization/business checks still run after inversion.

The eleven direct-body operations cover forecast settings, automation create/update, energy settings, tariff component/network writes, electricity alerts, portfolio create/update and user/device feedback. Feedback context.expectedPrice is EUR c/kWh with incVat=null because the report does not establish a tax basis; the same declared field is normalized on the five canonical feedback responses. Opaque integration/provider/alert-rule parameter protocols retain their own documented units; this adapter does not infer a currency from arbitrary JSON keys or change a provider command.

Three preference inputs gain concrete canonical schemas from the existing original PreferencesDocument Zod source. Canonical writable fields are location/features/news/energy/markets/map/transport/notifications/display and readingHistoryEnabled. All are optional and object fields are recursively partial; arrays are atomic and retain their original constraints. Defaults are removed from patches so omitted fields cannot reset saved settings. Derived version/city and legacy flat aliases (sources/topics/watchlist/layout/language/digestEmailEnabled) are not canonical write fields. Use structured fields and send changes only. Native JSON keeps the legacy alias behavior.

- `PUT /me/preferences`: the typed structured preference patch directly.
- `POST /onboarding/preview`: `{preferences:PreferencePatch}`.
- `PUT /onboarding/steps/:stepId`: `{data:Partial<PreferencesDocument[stepId]>}` for location/features/news/energy/markets/map/transport/notifications/display. The path selects the exact section schema; OpenAPI publishes the nine named schemas and x-hommik-body-by-path. Generated Money requests correlate stepId with its body. The other eight sections are never applied by an energy-step request.

There are29 declared monetary bindings across14 input operations, including the path-specific onboarding variants. Empty partial objects retain their original no-change semantics. A canonical body media type on an operation outside this list is415 UNSUPPORTED_MEDIA_TYPE when a body is present; its request is not passed to a mutation handler. This adds that reviewed HTTP error and its two-language text. All requests retain the existing64KiB body limit. Exact complete native/canonical request examples and rejection cases are [v27-inputs.json](backend/src/mocks/data/v27-inputs.json). No data request can fall back to these documentation/mock examples in real mode.

### Selected data labels and outlook text in six languages (specified first)

Canonical data adds a `localized` object at the exact schema bindings in [data-labels.json](backend/src/api/conventions/data-labels.json). Resource.locale selects its text. Existing source fields remain, including name_et/name_en/name_ru, descriptions, attribution, publisher/user text and narration language. The new object is strict and has the fields listed by its binding; every listed field is required. There is no implicit English fallback. The dictionaries are [ui-labels.json](backend/src/lib/ui-labels.json), [ui-weather.json](backend/src/lib/ui-weather.json) and [ui-outlook.json](backend/src/lib/ui-outlook.json).

- An object with an explicitly bound pair of `<field>_et` / `<field>_en` gains `localized:{<field>:string|null,...}` for each bound field (name, description, message or billHint). Existing et/en text is selected when present; the fixed dictionary supplies other translations. Unknown operator-authored labels without a requested translation return null, preserving the original language columns. Fixed catalogue labels must have complete two-language dictionary entries; the CI coverage check rejects missing entries. Provider/product proper names may be identical across languages.
- Bound weather objects (numeric/nullable WMO code and temperature fields) gain `localized:{description:string|null,...}`. A null code yields null; a supported code uses its two-language WMO description; an unrecognized numeric code returns the localized unknown label. This applies to current/hourly/daily weather, capital weather and attached previews/scenes. It does not translate external warning/news text or traverse opaque provider properties.
- Country/search objects with bound multilingual names and a valid iso2 use the runtime ICU region name for localized.name; an unavailable ICU translation is null. A country profile additionally gains `localized:{currencies:{code:string,name:string|null}[],languages:{code:string,name:string|null}[]}`. These are names of the profile's observed currency/language sets, using ICU and the existing country reference codes; no missing population/weather/trade observation is filled in. Four World Bank indicator items gain `localized:{name:string|null}` using their stable indicator ids.
- Each bound forecast-summary day gains `localized:{text:string|null}`. The exact template uses only its existing delivery date, source (official/forecast/mixed), outlook and averageFinal EUR c/kWh including VAT. The displayed average rounds to at most one decimal; non-official/mixed days include the explicit uncertainty sentence. Unknown/incomplete monetary data yields null. It adds no forecast, recomputation or invented observation, and leaves original text/content language available.

Bindings are found from the declared canonical schema, with union branch syntax normalized for stable coverage. Conversion visits declared properties/items only, never arbitrary JSON/GeoJSON properties, and validates the original response first. Nested aggregates reuse the same selected labels without applying monetary conversion twice. Default JSON keeps its shapes; two corrupted Estonian map-preset names are corrected as ordinary text defects. Exact full fixtures in [v27-data-labels.json](backend/src/mocks/data/v27-data-labels.json) cover two-language weather, catalogue labels, null/unknown translations, country names and forecast outlooks. All new dictionary sets also appear in canonical /catalog/i18n; every locale has the same keys.

### Two-language canonical presentation: locale, errors and string catalogue (specified first)

Every canonical data operation accepts `lang?:"et"|"en"|"ru"|"lv"|"lt"|"fi"`. The selected interface locale is returned in Resource.locale. Selection order: explicit lang, explicit legacy language when valid, saved account/device interface preference, supported Accept-Language (including regional tags and quality weights), then et. An invalid explicit lang is400 VALIDATION_ERROR. It never writes preferences or changes the security clock. Canonical cursors bind the selected interface locale as well as their existing scope.

Interface locale and content language are separate. Existing language query/body fields, publisher text, user-authored text, legal/source attribution and stored content-language preferences retain their original semantics. For the two narration-metadata reads that already use lang for the Estonian narration selection, canonical requests use contentLanguage instead; its allowed value is et and its default remains et. Their canonical lang is the two-language interface locale. Default application/json keeps its original lang=et contract. OpenAPI describes the shared lang parameter's legacy schema in x-hommik-legacy-schema; generated named legacy functions retain that original type. An unsupported contentLanguage is400, rather than a promise to synthesize unsupported audio. Binary media and SSE protocols are unchanged.

Canonical HTTP errors and the six registered composed-resource section errors return server-owned text in the selected locale. Their codes, details, retryAfter and section states are unchanged. Existing et/en messages are reused; lv/lt/fi include complete status/recovery fallbacks and all existing catalogue keys. Operator-defined or upstream diagnostics are never echoed through the canonical generic fallback. Specific applicability/no-observation/schema/disabled messages have six explicit translations. The published HTTP error reference remains the complete technical meaning/recovery reference.

Canonical `GET /catalog/i18n?lang=fi` returns Resource<{language:UiLocale,messages:Record<string,string>,updatedAt:Timestamp,stale:boolean}> with the same complete key set in both languages. It uses server-owned dictionaries; default JSON still accepts its original language query and returns its original three-language representation. Translation data and exact request/response/error fixtures are [ui-extra.json](backend/src/lib/ui-extra.json) and [v27-locales.json](backend/src/mocks/data/v27-locales.json). No English fallback is substituted for a missing lv/lt/fi catalogue key; a key-set CI check rejects missing translations. Remaining selected data-field labels and factual outlook templates are specified separately before their implementation.

### Canonical aggregate applicability (specified before implementation)

Canonical section states distinguish an inapplicable section or missing authentication from a failed source. These rules add no HTTP codes or endpoints and leave default JSON unchanged. Exact policies are [section-states.json](backend/src/api/conventions/section-states.json); complete native/canonical examples and their trusted caller context are [v27-applicability.json](backend/src/mocks/data/v27-applicability.json).

- Country EE's trade-with-Estonia section is unavailable with NOT_FOUND and `Trade with Estonia is not applicable to Estonia.` It is not an upstream failure.
- A country's capital-weather section is unavailable with NOT_FOUND and `This country has no capital-weather location.` when its profile has no capital and the section has no observation. A real valid observation, existing schema/configuration error or an unknown profile is not replaced.
- A feature-catalogue digest sample is personal. A trusted HTTP context without a user id receives unavailable with UNAUTHORIZED and `Sign in to see your morning digest.`; its corresponding feature-item sample is null, including when a reusable native sample was supplied. Authenticated users retain normal observation/configuration/error semantics. No caller identity is inferred when converting standalone fixtures without an HTTP context.

These are200 aggregate section states, not404/401 responses for the aggregate. Empty successful event/article collections remain valid observations. Localized messages follow the separate presentation contract; publisher/provider content is preserved.

## Route matching clarification (specified before implementation)

Static path segments are case-sensitive, including `/api/v1`. Use the exact paths published in OpenAPI. Undocumented case aliases such as `/api/v1/CITIES` and `/API/V1/cities` return404 NOT_FOUND rather than reaching a handler without its contract/feature checks. Parameter values retain their documented normalization: for example country code `EE` is valid. Trailing-slash handling is unchanged. Exact request/error examples are in [v27-routing.json](backend/src/mocks/data/v27-routing.json). This closes a mismatch between Express's former default and the case-sensitive contract/feature matchers; it does not add a route.

## Explicit v2 JSON representation: freshness and money (specified first)

### Embedded device-feed aggregate (specified before implementation)

Canonical `GET /devices/:id/feed` also applies the canonical digest data schema to `data.scenes[]` entries whose type is digest. The exact binding and nested section pointer are [embedded-sections.json](backend/src/api/conventions/embedded-sections.json), with an exact native/canonical feed example in [v27-scenes.json](backend/src/mocks/data/v27-scenes.json). This closes the nested aggregate in addition to the five top-level sectioned operations.

That scene's data is exactly the canonical data payload of `/me/digest/today`, including typed section statuses, normalized content and EUR/cents-per-kWh money. It does not contain another Resource envelope. Conversion uses the already validated native scene subtree, never an already converted monetary value, so factors/VAT are applied once. Scene order/ids/durations, leases, generation, freshness, article references, other scene variants and default JSON stay unchanged. No extra reads, writes or source calls occur. Invalid native data retains the original response-schema failure behavior; safe section-local validation errors retain the digest's documented behavior. CI must detect a new unbound nested sections schema. Two-language presentation and applicability distinctions are still pending.

### Typed feature-catalogue samples (specified before implementation)

Canonical `GET /catalog/features` gives concrete types to all ten `data.sections` and every returned feature item's sample. The existing current-view page and feature metadata remain. Each item is discriminated by id; sample is null or the exact type for that id. Bindings, projections and renaming are [catalogue-sections.json](backend/src/api/conventions/catalogue-sections.json), with exact native/canonical fixtures in [v27-catalogue.json](backend/src/mocks/data/v27-catalogue.json).

| Feature id  | Canonical sample / section data                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------------------------- | ----------------------- | ------------------- | ----------------------------------------------------------------------------------- |
| news        | `{title,summary,sourceName,url,publishedAt}`; sourceName is the cached sample's outlet display name, not a source id  |
| weather     | The concrete cached weather shape specified for onboarding preview, without city/extras/freshness/current.description |
| electricity | One canonical `/electricity` delivery slot, including final-price breakdown and Money/VAT units                       |
| markets     | One canonical `/markets` quote with Money price/change/sparkline, retaining its currency/subunits                     |
| currency    | `{base:"EUR",date,rates:{code,rate,changePct}[]}`, using the concrete `/currency` field schemas                       |
| map         | `{title,location,importance}`, using the concrete event field schemas                                                 |
| baltic      | `{observedAt:Timestamp,productionMw:number                                                                            | null,consumptionMw:number | null,systemBalanceMw:number                           | null,renewableMw:number | null,solarMw:number | null}`; the latest retained Elering EE system row, without invented flow/mix values |
| signals     | `{rates:{id,name,ratePct,from:Date                                                                                    | null}[],nextMeeting:Date  | null}`, using the concrete central-bank field schemas |
| transport   | A bounded attached cached departure array with the concrete `/transport/departures` item schema                       |
| digest      | The canonical digest content object, including normalized electricity, forecast and EUR portfolio values              |

Sections use the strict Section union already defined. Native source constraints validate before conversion; exact inherited monetary rules apply once. The item sample and successful/stale corresponding section data agree. Missing observations yield null item samples; a successful null observation is unavailable. Malformed samples yield null item samples and safe section-local RESPONSE_SCHEMA_ERROR, preserving other sections. Empty valid arrays remain valid observations. No additional upstream/database reads, fixture fallback, preference write or cache mutation is introduced; default JSON remains unchanged.

For baltic, the native cached source has `{success:true,data:{real:{timestamp:number,production:number|null,consumption:number|null,system_balance:number|null,production_renewable?:number|null,solar_energy_production?:number|null}[]}}`. timestamp is Unix seconds in that internal provider payload only. The canonical sample selects the last row, converts its instant to ISO8601 with offset and projects/renames the listed measurements; absent optional measurements become null. An empty real array yields no sample. Provider arrays and attached sample content retain their bounded sample semantics; dedicated data routes provide browsing/history. Applicability states on other composed resources and two-language presentation remain pending.

### Typed onboarding preview samples (specified before implementation)

Canonical `POST /onboarding/preview` gives concrete types to its cached weather/market samples and all five sections. The exact source-schema selectors and section rules are [preview-sections.json](backend/src/api/conventions/preview-sections.json); exact native/canonical success/stale/unavailable examples are [v27-preview.json](backend/src/mocks/data/v27-preview.json). The request body, cache-only behavior and default JSON representation are unchanged.

`data.weather` is null or `{current:{tempC,feelsLikeC,windMs,windDir,precipMm,code},hourly:{time,tempC,precipProb,code}[],daily:{date,minC,maxC,precipMm,code,sunrise,sunset}[]}`. All numbers/ISO dates/instants use the concrete `/weather` field schemas; these cached samples have no city/extras/freshness fields or current.description. `data.markets` is null or `{symbol,name,exchange,price:Money,currency,change:Money,changePct:number,sparkline:Money[]}[]`, using the canonical `/markets` quote schema and its exact inherited monetary rules. Each quote keeps its own currency/subunit spelling and incVat=null. These are bounded attached cache samples; use the dedicated data routes for browsing/continuations. The news, currency and electricity root fields keep their existing canonical shapes, including all final-price/VAT normalization.

Each of news/weather/electricity/markets/currency uses the previously defined strict Section union, with its concrete corresponding root-field data type. The original source schema is validated before sample conversion; prices are normalized exactly once. A disabled panel (absent from enabled) is unavailable with FEATURE_DISABLED. A missing cached observation, or news.available=false, is unavailable with UPSTREAM_UNAVAILABLE. A malformed sample becomes null in its root field and a safe RESPONSE_SCHEMA_ERROR in that section; other sections remain usable. Unknown/provider/private fields and rejected sample values are not echoed. No upstream calls, invented observation, fixture fallback, preference write or cache mutation is introduced. Catalog-feature sample typing, other aggregate statuses and two-language presentation remain separate pending increments.

### Typed aggregate sections, first increment (specified before implementation)

Canonical `/dashboard`, `/me/digest/today` and `/countries/:iso2` replace their opaque section-data schemas with concrete schemas. Exact bindings are [sections.json](backend/src/api/conventions/sections.json). Each field is this strict discriminated union:

```ts
type Section<T> =
  | { status: "ok"; data: T }
  | { status: "stale"; data: T }
  | { status: "error"; error: { code: string; message: string } }
  | { status: "unavailable"; error: { code: string; message: string } };
```

Dashboard data uses the concrete canonical data schema of its named read operation, including money units and collection pages. Native child responses are validated before conversion. Digest sections reference their already normalized content fields; portfolio is EUR Money. Country sections reference their already normalized corresponding fields; events is its complete `{items,nextCursor,selection}` current-view page. The remaining aggregate context is preserved. These section bindings do not trigger extra upstream/database reads or invent missing observations.

Existing successful/stale section state is preserved with validated data. A configured-disable/key/rights error in the exact unavailableCodes list becomes unavailable and retains its code/message. Other existing errors stay error. A null successful observation becomes unavailable with UPSTREAM_UNAVAILABLE. Invalid child data becomes a section-local error with RESPONSE_SCHEMA_ERROR and the safe message `Unexpected response from the server.`; other sections remain usable and private/provider data is not echoed. Section error codes must come from the HTTP error catalogue; this does not imply an HTTP status for a section inside a200 aggregate. Default JSON retains its existing section schema/state semantics.

Exact real-shape development examples for successful/stale nested electricity and the two error states are in [v27-sections.json](backend/src/mocks/data/v27-sections.json). Two-language error presentation, the two remaining opaque onboarding/catalogue sample aggregates and other composed resources follow in later separately specified increments; this step does not claim their migration is complete.

### Remaining collection views (specified before implementation)

The exact73 operation/102 collection-field policies and41 explicit vector/protocol exclusions are [views.json](backend/src/api/conventions/views.json). All73 canonical reads accept `cursor?:string` (1..512) and `pageSize?:integer` (1..200, default50). A one-collection operation replaces its old collection alias with `items`, adds `nextCursor` and `selection`, and retains all other context. An operation with several collections retains each collection's name, replacing its array with the following concrete page shape:

```ts
type ViewPage<T> = {
  items: T[];
  nextCursor: string | null;
  selection: { kind: "current-view"; size: number };
};
```

Multi-collection operations also accept `collection?:string`, whose enum is the exact policy field names; use it to identify the collection being continued. A signed cursor already identifies its collection, so collection can be omitted on continuation. If provided it must agree. Other collections return their first page; merge only the requested collection's page into frontend continuation state. Filters and pageSize apply as documented; pageSize may change between calls. Every response reports the size of the full authorized current selection, before pagination, not a database-wide total.

These are pages of the existing live selection, preserving source ordering and the original source/ranking/date-window/candidate limits. They are not additional historical backfills. In particular ranked recommendations, viewport-independent top events, active device command/log queues and bounded third-party selections retain their existing extents. Null means the end of that current selection. The four stored-history routes above use database keysets instead. No unbounded in-memory result cache or fixture fallback is introduced. Individual item values may refresh, while changes to ordered identities invalidate the token.

Tokens are authenticated, expire after ten real-clock minutes, and bind the exact operation/path, selected collection, original filters, effective calendar/language and caller session/device generation. Invalid tokens return400 INVALID_CURSOR; expired, changed-scope or changed-order/membership tokens return400 CURSOR_EXPIRED. Each continuation runs the current authorization, feature and source checks. Default JSON retains its old query/response contracts. Exact terminal/empty canonical fixtures for all73 operations are updated in [v27.json](backend/src/mocks/data/v27.json).

Pagination applies to browseable collections. Ordered chart/forecast/calendar-metric vectors, comparison samples explicitly selected by the request, coordinates, preference/enum sets, attached entity content and GeoJSON/MapLibre/device-playback/narration/export/operational protocols retain their value/protocol semantics. The exclusion catalogue names each affected top-level array field and its reason. CI must reject a new unclassified top-level collection rather than silently omit its pagination policy.

### Stored-history cursors (specified before implementation)

Canonical `GET /me/saved`, `/me/history`, `/me/notifications` and `/admin/jobs` accept `cursor?:string` (1..512) and `pageSize?:integer` (1..200, default50). Each returns Resource.data `{items:T[],nextCursor:string|null,...context}` with its existing item fields and remaining context (`trackingEnabled` or `unreadCount/updatedAt/stale`). Legacy collection aliases are removed only in canonical JSON. The exact four field/time/identity policies are [histories.json](backend/src/api/conventions/histories.json); canonical fixtures are updated in [v27.json](backend/src/mocks/data/v27.json). Default JSON keeps its original shapes and limits.

These are real database keyset pages without the legacy100-row notification/reading-history cap. Descending order is savedAt/articleId, openedAt/articleId, createdAt/id or startedAt/id, respectively. All timestamp ties use descending string identity. Rows added or moved ahead of the continuation boundary require a first-page refresh; this is a live history, not a frozen snapshot. Deletion or curation can remove rows without invalidating the entire cursor. Reading-history tracking disabled returns an empty terminal page. Notification unreadCount is the current total, not a page subtotal.

History cursors expire after ten real-clock minutes and bind the operation, filters, effective calendar/language and caller session/device scope. They do not expose credentials or private filter text. Invalid tokens return400 INVALID_CURSOR; expired or different-scope tokens return400 CURSOR_EXPIRED. Continue with the same filters; pageSize may change. `/admin/jobs` keeps its name/status filters; its legacy limit is a page-size alias only when pageSize is absent. Authorization and visibility checks run for every page, including cursor continuations. Business time travel cannot extend expiry. No source collection is read into an in-memory fixture/snapshot for pagination.

### Catalogue cursors (specified before implementation)

The11 complete catalogue routes listed in [catalogues.json](backend/src/api/conventions/catalogues.json) additionally accept canonical-only `cursor?:string` (1..512 characters) and `pageSize?:integer` (1..200, default50). Original query parameters retain their meaning. Their canonical Resource.data shape is `{items:T[],nextCursor:string|null,...context}`; the prior collection alias is removed and every other field is preserved. Default JSON stays unpaged with its existing field/query names. Exact terminal/empty response fixtures for all11 are updated in [v27.json](backend/src/mocks/data/v27.json).

Pages keep the source catalogue order. nextCursor is an opaque authenticated token, valid for ten real-clock minutes. It binds the operation/path, filters, effective timezone/language, authenticated session/device generation (or public/guest scope), collection field and ordered item identities. The exact stable identity paths are part of the policy file. Changing membership/order invalidates continuation; changing nonidentity values does not freeze them, and each response reports its own freshness. This is pagination of a live complete catalogue, not a stored snapshot of item values. These routes have no hidden candidate cap. A null cursor means all catalogue items in this view have been traversed.

Pass the cursor unchanged with the same filters/scope; pageSize may change between pages. Malformed/unverifiable tokens return400 INVALID_CURSOR. Expired tokens, changed scope or changed ordering/membership return400 CURSOR_EXPIRED. Both require refreshing the first page (including any cached first-page response) and discarding old continuation state. Cursor bytes contain no cookie, session identifier or private filter text. Server signing keys are never sent. Business time travel cannot extend expiry. Public pages still run the normal auth/feature/route checks; cursors cannot bypass them. No fixture or snapshot cache is used in real mode.

The two cursor error meanings/recovery hints are broadened in the exact [error catalogue](backend/src/api/conventions/errors.json) and the self-documentation example. Other unpaged user/history/selection lists and aggregate collections follow in later increments; this catalogue step does not claim their migration is complete.

### Complete HTTP error catalogue (specified before implementation)

OpenAPI adds the required top-level extension `"x-hommik-errors": Record<ServerErrorCode,ErrorInfo>`, where `ErrorInfo = {httpStatuses:number[],meaning:string,recovery:"correct"|"authenticate"|"permissions"|"refresh"|"wait"|"configure"|"report"}`. httpStatuses is a nonempty list of possible HTTP statuses for that code; meaning is its English technical reference (not a localized UI label). The exact241-code catalogue is [errors.json](backend/src/api/conventions/errors.json). The exact self-documentation mock/example includes the complete same catalogue in [examples.json](backend/src/api/examples.json). Backend/ERRORS.md will render the list for readers.

Canonical error.code is the enum of these241 HTTP error codes; details/message/retryAfter retain their specified shapes. Default JSON retains its existing string code schema. A code can have more than one HTTP status: inspect the actual response status and code together. Recovery is a suggested action, not permission to automatically retry a mutation. wait must respect Retry-After; configure includes missing credentials/rights; report should include X-Request-ID without private payloads. Runtime/CI schema guards reject undocumented canonical codes. The development test-isolation startup failures and SDK transport/handler codes have their own documented scope and are not server HTTP codes.

The audit corrected the previous generated catalogue: GBP/NOK/PLN/SEK/USD were currency data, STREAM_INTERRUPTED was a server log marker, and three real commercial market entitlement errors were missing. FRAME_NOT_FOUND is404 and RADAR_UNAVAILABLE is503; conditional branches must not be assigned a guessed500. Four codes have multiple observed runtime statuses; UPSTREAM_UNAVAILABLE additionally permits the already documented generic502 gateway representation, alongside503. The413 example uses the actual BODY_TOO_LARGE code. Future source changes require an updated meaning/status entry; the scanner must inspect actual AppError/error envelopes, not arbitrary fields named code.

### Native cursor pages (specified before implementation)

The18 existing cursor-based operations use one canonical collection shape inside Resource.data: `{items:T[],nextCursor:string|null,...context}`. Context is exactly the operation's remaining noncollection fields; OpenAPI publishes each concrete schema. The original collection property (for example users, devices or requests) is replaced by items, without a duplicate alias. Operations already using items keep it. The complete exact operation/property mapping is [pages.json](backend/src/api/conventions/pages.json), and all18 canonical page examples are updated in [v27.json](backend/src/mocks/data/v27.json).

Their cursor/limit query parameters, ordering, authorization, filtering, cursor validation/expiry and cursor tokens keep the original service's semantics. Pass nextCursor unchanged as that same operation's cursor query value. Null means the service has no further page. A cursor is scoped data, separate from Last-Event-ID and timezone preferences; do not share it between accounts or different filters. Default application/json collections retain their original property names. No extra reads, snapshots, offset tokens or simulated rows are introduced by this naming increment. Catalogues and legacy lists without cursors are the next pagination increment; this18-operation normalization does not claim that migration is finished.

### Request-local calendar increment (specified before implementation)

Canonical requests additionally accept `?tz=<IANA timezone>` on every eligible JSON operation. It is optional, max100 characters, and validated using the installed IANA/Intl timezone database, including its accepted identifier aliases and casing (UTC is allowed; raw offsets and unknown identifiers are rejected with400 VALIDATION_ERROR). It applies only with the explicit canonical Accept header. Default application/json query schemas stay unchanged.

Timezone precedence: explicit tz; authenticated user's preferences.location.timezone; paired device owner's preferences.location.timezone (the device's inherited timezone); valid unconsumed guest preferences; Europe/Tallinn. An unpaired device uses Europe/Tallinn unless tz is explicit. No setting, cookie or device assignment is mutated by this override. The canonical envelope's timezone reports the resolved timezone.

User-calendar "today"/"tomorrow" electricity selection and date defaults for name days, calendar, transport date requests, currency history, investment-date validation and electricity statistics use a request-local calendar context. A local day is [local midnight,next local midnight), preserving23/25-hour DST days. ISO timestamps remain absolute instants with offsets, commonly Z. Explicit dates remain explicit. Operator network bands, Estonian public-holiday definitions, transport agency timetables, weather provider day boundaries, market/model delivery calendars and background-job schedules keep their own documented domain timezone. Existing personalized agenda/digest/automation calendars already use the saved preference timezone; the tz override is for the listed shared read calendars and does not rewrite persistent plans. No Date.now/global clock, session/token expiry, cache TTL, provider observation timestamp or cron clock is changed. Jobs exit the HTTP calendar context.

Electricity cache identity includes the complete requested interval when using a nondefault calendar, preventing equal UTC starts with different DST ends from sharing a snapshot. All upstream prices remain real observations; a missing interval is unavailable rather than replaced by fixtures.

Exact clock/boundary fixtures and a canonical name-day response are in [v27-timezones.json](backend/src/mocks/data/v27-timezones.json). These are deterministic examples, not virtual production time. The later development time-travel facility will use the same request-local calendar boundary without changing security clocks.

Request `Accept: application/vnd.hommik.v2+json` on an existing `/api/v1` operation to opt into the canonical representation. The URL, cookie path, authorization, side effects, request JSON and HTTP status remain those of that operation. Missing Accept, `*/*` and `application/json` select the existing representation. The server sends `Vary: Accept` and the selected Content-Type. There is no implicit upgrade. Existing frontend and Pi callers can continue using their current contract.

This is the first conventions increment. Cursor normalization, aggregate statuses and two-language presentation follow in separately specified increments; this increment does not claim those migrations are complete.

Every registered JSON success response other than operational `/health` and the versioned `/me/export` download has this exact envelope in the canonical representation:

```ts
type Resource<T> = {
  data: T;
  updatedAt: string; // ISO8601 with offset; native snapshot timestamp, otherwise representation time
  stale: boolean; // native cached-fallback indication; missing native flag means false
  locale: "et" | "en";
  timezone: string; // resolved IANA request calendar timezone
  source: {
    id: string; // hommik:<first path segment>, identifies this composed resource
    type: "derived" | "mock";
    observedAt: string | null; // explicit native observedAt only; never inferred from generatedAt
  };
};
type Money = {
  amount: number;
  currency: string | null; // provider currency spelling preserved, including GBp; null = unknown
  unit: "currency" | "quote" | "c/kWh" | "month" | "A·month";
  incVat: boolean | null; // null for financial quotes/cash without an electricity VAT interpretation
};
```

`data` is the operation's existing validated response with only the exact monetary field transformations in [the v27 money rulebook](backend/src/api/conventions/money-rules.json). Each rule identifies the HTTP operation, direction and JSON Schema pointer, the canonical field name, unit, currency source, VAT interpretation and conversion factor. Only response rules apply in this increment; request bodies remain the published application/json schemas. The rulebook is contract data, not a pattern matcher enabled against arbitrary application payloads. Nonmonetary values, exchange rates, percentages, coordinates, durations, counts and identifiers retain their units and types. Nullable money remains null. Quote sparklines contain Money values. Currency is resolved from the containing quote/instrument or explicitly named currency field; missing currency is reported as null. Provider quote subunits are preserved and must not be relabelled GBP.

Electricity exchange prices and forecast errors/quantiles convert from EUR/MWh to c/kWh with factor0.1 and incVat=false; final rates have incVat=true. Seller/network/statutory rates are ex VAT, with the VAT component separately identified. Monthly bills and fixed fees remain EUR cash/monthly amounts. The monthly `breakdownEur` and per-kWh `breakdown` deliberately use different units. Equivalent legacy aliases collapse to one canonical field using the explicit field priority: spotCentsKwh, avgSpotCentsKwh, avgPriceEurMwh, avgSpotEurMwh, priceEurMwh, priceCentsKwh, avgPriceCentsKwh, price, avgPrice. A legacy `unit: "EUR/MWh"` becomes `sourceUnit`, describing provenance rather than the normalized values. This conversion does not change tariff calculation or round intermediate amounts.

The exact canonical fixtures for all271 eligible responses and the two extended error examples are [v27.json](backend/src/mocks/data/v27.json). They are illustrative development values. Real mode never reads them. Runtime conversion first validates the original Zod response (including refinements), then validates the converted representation against its generated canonical Zod/JSON Schema. Invalid output returns a safe RESPONSE_SCHEMA_ERROR. Empty204 responses, SSE frames, binary downloads, operational health and account-export schemas retain their own documented protocols.

Canonical errors use `{error:{code:string,message:string,details?:{path:string,code:string}[],retryAfter?:number}}`. details contains safe validation paths/codes, never submitted values, credentials or provider internals; retryAfter is nonnegative seconds and agrees with Retry-After when present. Legacy errors retain their strict two-field body. Both representations use the existing correct HTTP status and X-Request-ID. Two-language error messages and the complete code-meaning reference follow in the localization increment.

OpenAPI3.1 version27.0.0 publishes both JSON response media types and exact schemas/examples per operation. The default generated client pins application/json; canonical calls will receive separate typed access so existing callers do not acquire a union of incompatible response DTOs.

## Frontend readiness: generated OpenAPI and examples (specified first)

OpenAPI3.1 at GET /api/openapi.json is the machine-readable contract. Its schemas are generated from the same Zod registry that validates requests and successful JSON responses. CONTRACT.md records version decisions and behavior; backend/openapi.json is the checked-in generated artifact. Existing /api/v1 business response shapes and authentication behavior stay at their documented versions. This revision adds documentation metadata and coverage checks, not a second implementation of business DTOs.

GET /api/openapi.json has no query or authentication. It returns200 application/json with a valid OpenAPI3.1 document: {openapi:"3.1.0",info:{title:"Hommik API",version:"26.0.0"},servers:[{url:"/"}],components:{schemas:Record<string,JSONSchema2020_12>,securitySchemes:Record<string,SecurityScheme>},paths:Record<absolutePath,PathItem>,"x-hommik-sse":StreamCatalog}. PathItem, Operation, Response and SecurityScheme use their OpenAPI3.1 definitions. Every owned HTTP route, including this document, operational health/metrics and all admin/device/integration routes, is included. Swagger UI and its third-party static assets remain the presentation of this document at /api/docs/.

Every operation has a unique stable operationId, request/parameter examples where applicable, a success response example or an explicit binary/redirect/empty-response example, and standard JSON error schemas/examples. Examples are illustrative development values, never provider observations, credentials or a real-server data fallback. Dated examples are fixed for reproducible generation; replace event timestamps and real identifiers when exercising freshness-sensitive writes. An example signature illustrates its shape and cannot authorize a webhook. Cross-field Zod refinements remain enforced by the server and example tests even when JSON Schema cannot express them.

```ts
StreamCatalog = {
  path: "/api/v1/stream",
  heartbeatSeconds: 25,
  cursor: {
    header: "Last-Event-ID",
    query: "lastEventId",
    pattern: "^\\d{1,10}$",
    expiredStatus: 409,
    expiredCode: "STREAM_CURSOR_EXPIRED",
  },
  events: Record<
    StreamEventName,
    {
      payload: { $ref: string };
      example: unknown;
      delivery: "durable" | "volatile";
      audience: "public" | "user" | "device";
    }
  >,
};
```

The21 event names are device.broadcast, notification.unread, electricity.forecast.updated, positions.updated, device.feed.updated, device.paired, device.unpaired, device.settings, device.action, device.home.updated, home.updated, automation.updated, household.updated, device.household.updated, calendar.updated, device.agenda.updated, alert.triggered, event.breaking, event.updated, price.tick and electricity.published. Each payload has a named component schema generated from streamSchemas; exact examples are in backend/src/api/examples.json. positions.updated is volatile and may have no durable id. Heartbeats are SSE comments. Durable ids resume strictly after the acknowledged id; expired/unknown history returns409 STREAM_CURSOR_EXPIRED. After refreshing snapshots, reconnect without the expired cursor. Keep cursors scoped to authentication and subscription filters; close streams on logout, ownership changes or device unpairing. Existing symbols/bbox/zoom filtering and private recipient/generation checks remain authoritative.

Shared client replay checkpoints are {eventId:string,scope:string,subscription:string}; scope/subscription are opaque local identities, never user ids or tokens. Reuse is accepted only with the same client authentication scope and query filters. A scope change closes its stream and clears the cursor. The client delivers only known catalog event names, rejects malformed JSON/oversized frames, ignores duplicate durable ids, and continues to deliver id-less volatile positions. A409 expired cursor clears replay history; the React adapter opens a fresh stream and refreshes scoped active snapshots before consuming it. Core consumers supply onResync for that recovery, otherwise the stream stops with the typed cursor error. Authentication/forbidden/configuration failures stop retries; transient disconnects use bounded exponential backoff and honor Retry-After. Checkpoints stay in memory and are not shared across sessions or viewports. No wire endpoint/payload shape changes are introduced by this client protocol.

CI compares the mounted Express routes with the generated document, rejects unknown mounts, missing operations and duplicate operationIds, validates every published example against its runtime Zod schema, resolves OpenAPI references, checks response enforcement and fails on generated artifact drift. Empty/redirect/binary responses are explicitly classified rather than represented as JSON. The shared generated client will consume this artifact; it must not maintain handwritten response interfaces.

Exact documentation/mock examples are committed in backend/src/api/examples.json before this revision's generator implementation. Production data handlers never import this file. The OpenAPI document may publish examples as documentation; only explicit non-production mock/scenario tooling may use them as endpoint responses.

Operational correction: ranked-news invalidation uses a transactionally updated, matching-origin shared revision token instead of updating every stored ranking row. Feed ingestion, clustering and curation advance it inside their existing transactions; ranked fingerprints/cursors include the token. This removes PostgreSQL bulk-update lock cycles while preserving immediate CURSOR_EXPIRED behavior after a committed news change. Rolled-back changes do not advance the revision. Existing JSON shapes, source/topic filters, ranking weights, chronological cursors and endpoint set are unchanged; old ranked cursors refresh through the existing400 flow. The control cache contains no user ids or article text and is never read across real/mock origins.

## Phase2.7: reviewed-feedback classifier loop (specified first)

Three new admin-only endpoints use the existing verified-admin authentication, audited write queue, JSON error envelope and updatedAt/stale metadata. No Article, device, digest, saved-news or privacy-export response shape changes. No frontend or agent code is added.

```ts
ClassifierKind = "category"|"location";
ClassifierReason = "INSUFFICIENT_LABELS"|"INSUFFICIENT_CONTROLS"|"NO_VALID_MODEL"|"NOT_TRAINED"|
 "LABELS_CHANGED"|"BASELINE_CHANGED"|"FEATURE_DISABLED"|"FLAGS_UNAVAILABLE"|"DATA_UNAVAILABLE";
ClassifierModelStatus = {kind:ClassifierKind,available:boolean,reason:ClassifierReason|null,reasonText:Text3|null,
 version:string|null,ruleCount:integer,trainedAt:ISO8601|null,
 accuracy:{baseline:number,candidate:number,samples:integer}|null};
ClassifierStatus = {enabled:boolean,available:boolean,reason:ClassifierReason|null,reasonText:Text3|null,
 models:ClassifierModelStatus[],data:{reviewed:integer,scanned:integer,current:integer,truncated:boolean},
 schedule:{cron:"0 4 * * 1",timezone:"Europe/Tallinn",
 lastRun:{status:string,startedAt:ISO8601,finishedAt:ISO8601|null,error:string|null}|null},
 notice:Text3,updatedAt:ISO8601,stale:boolean};
ClassifierDecision = "INSUFFICIENT_LABELS"|"INSUFFICIENT_CONTROLS"|"NO_RULES"|"NO_IMPROVEMENT"|
 "REGRESSION"|"WOULD_ACTIVATE"|"ACTIVATED"|"UNCHANGED"|"LABELS_CHANGED";
ClassifierEvaluation = {id:string,kind:ClassifierKind,mode:"evaluate"|"train",
 status:"evaluated"|"activated"|"retained"|"rejected"|"insufficient_data",
 decision:ClassifierDecision,decisionText:Text3,modelVersion:string|null,createdAt:ISO8601,
 trainingSamples:integer,evaluationSamples:integer,trainingGroups:integer,evaluationGroups:integer,
 controlSamples:integer,baselineAccuracy:number|null,candidateAccuracy:number|null,coverage:number|null,
 changedPredictions:integer,improvedPredictions:integer,regressedPredictions:integer,ruleCount:integer,corpusHash:string};
GET /admin/classifiers/status  // no query → ClassifierStatus, models always category then location
GET /admin/classifiers/accuracy?kind=category|location&from=YYYY-MM-DD&to=YYYY-MM-DD&cursor=&limit=20
 → {evaluations:ClassifierEvaluation[],nextCursor:string|null,notice:Text3,updatedAt:ISO8601,stale:boolean}
POST /admin/classifiers/retrain {mode?:"evaluate"|"train"} // default evaluate; empty object allowed
 → 202 {request:AdminJobRequest,updatedAt:ISO8601,stale:boolean}
```

Fractions are finite0..1, counts nonnegative integers and corpusHash is64 lowercase hexadecimal characters. Accuracy pagination is descending createdAt/id with an opaque cursor, limit1..50 (default20), optional inclusive date range up to366days and strict unknown-query rejection. Status/history remain readable when ingestion/training flags are off. Their metadata caches are60seconds fresh with matching-real stale fallback at most24hours after reload failure; pause decisions remain outside shared caches. These operational snapshots never authorize model use during an unavailable lineage check. A full database outage still returns the standard503. CLASSIFIER_STATUS_UNAVAILABLE is the safe cold-status error; no SQL/private feedback text is exposed.

POST evaluate queues classifier-evaluation; train queues classifier-training. Both use the existing audited AdminJobRequest shape/queue and job history. Evaluation stores actual candidate metrics but never activates a model; this is also the positive audit path. Training may activate only after all quality gates pass. Disabled news or the new global ingestion/training switch data.classifier-learning returns the existing503 FEATURE_DISABLED/FLAGS_UNAVAILABLE behavior; a later pause is checked again by the worker. The weekly0 4 \* \* 1 Europe/Tallinn job runs training. No email, push, physical command or external model/provider is involved.

Training uses only admin-approved ClassifierExample snapshots tied to visible matching-origin stored public RSS articles. Report comments, user/device ids, private context and raw engagement are excluded. At most the latest2000 reviewed examples are scanned, with scanned/current/reviewed counts and truncation explicit. New training rejects changed source snapshots, cleared/replaced labels, inactive/hidden/deleted sources/articles and mismatched origins. Stored story id (otherwise content hash) groups keep repeated reports together; chronological group splitting holds out the newest quarter. This cannot identify every unclustered paraphrase, which remains a limitation. Labels/outcomes from held-out groups never enter rule generation.

The feedback-rules-1 learner proposes bounded normalized two/three-word context rules in et/en. A rule needs support from at least3 distinct training groups and purity≥0.9. Classification requires corroborating rules for one label and preserves confident static predictions. Location rules can only reorder countries already detected by the gazetteer; any changed primary location uses that country's stored reference centroid, never an invented coordinate. It does not learn arbitrary locations from report text or claim city-level improvement. Baseline static category/geotag functions remain independently usable.

Per kind, activation requires≥24 training examples,≥8 held-out examples,≥2 already-correct baseline controls,≥3 improved held-out predictions, at least5 percentage points better accuracy and zero regressions on held-out examples that the baseline got right. Insufficient/non-improving candidates remain explicitly inactive; a valid prior model can be retained. These are measurements on reviewed feedback, whose selection bias prevents a population-accuracy claim. Original RSS feed-category annotations are not stored; available source section/URL and the frozen text define the documented baseline input. Training/version metrics are retained52weeks.

Models, evaluation history, relational example lineage and optional article-classification provenance are durable DB data. Active use rechecks the approved label snapshot identities/hashes, article visibility/origin and baseline policy version; deleted/replaced labels or deleted/hidden articles make the model unavailable and ingestion falls back to the existing static rules. Historical public text corrections do not rewrite old evaluation metrics. No reporter/comment is embedded in model payloads. Erasure cascades remove example lineage; stale operational status is never a substitute for live model eligibility. Real mode never reads fixture model/history rows, including under tests. Mock loaders require explicit non-production mock mode. No new personal export group or public model-weight endpoint is introduced.

Exact initial/empty-data mock fixtures: backend/src/mocks/data/v25-classifiers.json. No production accuracy or training examples are fabricated. Frontend handoffs are in FRONTEND-TODO.md.

Classifier implementation clarifications: repeated reports for an article/kind contribute only the newest eligible approved example, so they cannot inflate sample counts. Original feed-category annotations can make live ingestion more conservative than the reconstructed offline baseline. A busy/expired update lease returns503 CLASSIFIER_BUSY. Active model/provenance rows may outlive the52-week evaluation-history window so existing article provenance remains resolvable; inactive unreferenced versions are pruned. These limitations are shown with the reviewed-feedback accuracy scope.

Operational clarification: existing JobRun.error remains string|null. It preserves AppError codes and now records verified Prisma engine codes as PRISMA_Pnnnn; unknown failures remain JOB_FAILED. Raw database messages, SQL, metadata and user values are never stored in that field. This adds no endpoint or response field.

Story cluster merges and event synchronization share the existing cross-process story-clustering lease (180s). Contenders wait with backoff for at most30s; exhausted event/news updates fail503 STORY_PROJECTION_BUSY instead of reporting an incomplete refresh as successful. The public JSON shapes and route set are unchanged.

## Phase2.6: offline ranking evaluation (no new HTTP endpoint)

The HTTP contract stays v24. The offline CLI accepts a strict version1 JSON manifest: {version:1,origin:"fixture"|"real",cases:[{id:string,asOf:ISO8601,candidates:[{id,sourceId,title,summary,publishedAt:ISO8601,firstSeenAt:ISO8601,category,topic:string|null,storyId:string|null,region?:"ee"|"world",normalizedUrl?:string|null,reEmittedAt?:ISO8601|null}],filters?:[{kind:"source"|"category"|"keyword",value:string}],labels?:Record<articleId,0|1|2|3>,loggedSlate?:string[],outcomes?:[{articleId,kind:"click"|"qr"|"skip",at:ISO8601}],observationComplete?:true}]}. No user/device/session ids or arbitrary extra properties are accepted. Candidate ids are unique per case; public candidates not available at asOf are excluded. Outcome/label fields are held out of ranking. Logged outcomes require a unique known slate and completed observation window, are limited to that slate and at most24hours after asOf, and deduplicate article+kind. Limits:16MiB input,100 cases,5000 candidates/case and100000 total candidates.

Compare newest-first, previous source-cap-1 and default outlet-cap-2. The scoring formula/6h decay remain unchanged; canonical publisher editions share the existing max3/top20 and max2/consecutive constraints in outlet-cap-2. Category/topic top10 constraints, filters and one story/URL remain. A policy version enters ranking fingerprints so older cursor snapshots cannot mix policies. No source/party rating is introduced.

The version1 report is {version:1,generatedAt,origin,policies:[{id,cases,metrics:{selected,distinctOutlets,distinctCategories,outletDiversity,meanAgeHours,freshWithin6hShare,maxOutletTop20,maxConsecutiveOutlet,maxTopicTop10,duplicateStories,suppressedShown,ndcg10},replay:{availability:"matched_slates"|"no_logged_slates",matchedCases,unmatchedCases,impressions,clicks,qrScans,skips,clickThroughRate:number|null,qrScanRate:number|null,skipRate:number|null}}],excluded:{notYetAvailable:integer},engagement:{available:boolean,reason:"NO_CONSENTED_AGGREGATES"|"NO_HISTORICAL_SLATES"|null,from:YYYY-MM-DD|null,to:YYYY-MM-DD|null,counts:{sceneViews,taps,qrScans,skips}|null},limitations:Text3}. Metrics are equal-case arithmetic means (empty means/null NDCG remain null); rate denominators are impressions from exact ordered logged-slate matches only. Reordered/missing slates have null rates, not zero conversions or a causal estimate. NDCG uses supplied held-out graded relevance, not inferred engagement. The real DB command reads current visible public news and last week's existing opt-in daily news aggregates only; it creates no raw tracking/history, replay slate, actor profile, tuning deployment or outbound request. Aggregate taps are not article clicks; absent historical candidate/slate logs means counterfactual click-through cannot be estimated. Fixture input requires an explicit CLI switch and is never a real-server fallback.

Exact self-authored offline input fixtures: backend/tests/fixtures/ranking-evaluation.json. No new server response, personal export group, agent version or feature flag is added.

## Phase2.5: verified official RSS publishers (specified first)

New GET /reference/official-sources is public and accepts no query parameters. It reports server ingestion availability, not personal entitlements or a guarantee of current articles. The metadata remains reachable when news/provider flags are off. It returns exactly:

```ts
OfficialSourceReason = null|"RSS_NOT_VERIFIED"|"FEATURE_DISABLED"|"FEATURE_FLAGS_UNAVAILABLE"|
 "NOT_CONFIGURED"|"SOURCE_DISABLED"|"UPSTREAM_UNAVAILABLE";
OfficialSource = {
 id:"ppa"|"rescue"|"government"|"health",name:Text3,official:true,
 sourceId:string|null,websiteUrl:string,feedUrl:string|null,
 available:boolean,reason:OfficialSourceReason,reasonText:Text3|null,attribution:string,
 license:{name:string|null,url:string|null,commercialUse:"yes"|"no"|"unclear"},
 verification:{checkedAt:ISO8601,items:integer|null,newestItemAt:ISO8601|null,rssSha256:string|null},
 lastSuccessfulFetch:ISO8601|null,
 lastFetch:{status:"running"|"success"|"failed",startedAt:ISO8601,finishedAt:ISO8601|null}|null
};
OfficialSourceCatalogue = {label:Text3,notice:Text3,sources:OfficialSource[],updatedAt:ISO8601,stale:boolean};
```

Existing Article DTOs and entries in GET /news/sources gain optional official:true. Presence means the publisher is a verified public authority, not a credibility/accuracy/independence/party/emergency rating. Unmarked articles/source entries keep their exact previous shape; official:false is never emitted. No default field is inserted into old caches, archived digests or signed/hashed device scene payloads. Existing literal true markers are preserved. Fresh articles from verified seeded official sources carry the marker through ordinary serialization, saved news, events and device scenes that contain Article DTOs. This is additive; all existing fields and scene/digest/export versions remain unchanged. The agent already forwards optional Article metadata, so its version stays7.2.9. No frontend code is changed.

Source metadata lives in a new NewsSource.official boolean, default false (migration40 for SQLite/PostgreSQL). Only verified government and Health Board feeds are seeded true/active, with EE publisher country and Europe/Tallinn timezone. Classification comes from configured publisher metadata, never a headline keyword, source language or a guessed domain. No duplicate Article column is added.

Verified primary feeds: https://www.valitsus.ee/rss-feeds/rss.xml and https://www.terviseamet.ee/rss-feeds/rss.xml returned200/application/rss+xml and100 parseable items each. Latest feed dates were3December and19November2026 respectively; the Health Board homepage showed the same leading item, so no current-day publication is invented. Government/Health official websites advertise these endpoints. PPA and Rescue Board news listings returned200, but checked RSS candidates returned404 and no working RSS link was established. They remain sourceId:null/feedUrl:null/available:false/RSS_NOT_VERIFIED; no fake feed URL, HTML scraping or production placeholder source row is created. These are news feeds, not a machine-readable emergency warning channel.

The government privacy/terms page and primary sites were reviewed; no blanket RSS/content redistribution licence was established. Licence name/url remain null and commercialUse:unclear for these sources. Public RSS reachability does not establish a commercial or photo redistribution grant. Always retain publisher name/original link and the catalogue attribution. Before a commercial launch, the operator must resolve publisher-content rights; enabling a flag does not create rights. Detailed response hashes/dates/gaps are in backend/verification/official-source-preliminary.json and official-source-followup.json and DATA-SOURCES.md. No account, payment or new environment variable is needed.

New integration.official-feeds flag (48 keys total) is explicitly an ingestion switch, evaluated with the global job subject together with data.news. OFF stops official feed fetches, including direct refresh calls, and intentional skips do not make the aggregate news job fail. Source metadata/catalogue shows FEATURE_DISABLED; no unsupported PPA/Rescue endpoint can be enabled by a flag alone. Stored public articles remain historical facts under the existing data.news/curation/user preference rules; this ingestion switch does not rewrite, erase or grant access to personal data. Existing source selection/ranking/diversity and per-user filters continue to apply.

RSS ingestion uses the existing timeout, retry/backoff,600second real cache, safe HTML stripping, publication-date preservation, dedupe, per-feed error isolation, FeedFetch/JobRun journal and source-quality pipeline. Optional provider health metadata/quality checks respect intentional ingestion pause. A failed real fetch returns cached real data/stale or an error; no fixture is used. Catalogue operational status is cached60seconds with a matching-origin stale fallback at most24hours on status reload failure; flags are evaluated outside that shared status cache. Its stale flag describes the status cache, while verification/newestItemAt and lastSuccessfulFetch show source data ages separately. Raw upstream errors/stack traces and actor details are not public catalogue fields. Database outage/cold failure is503 OFFICIAL_SOURCES_UNAVAILABLE or the standard database error.

Catalogue unavailable-reason precedence is unverified RSS, unavailable/disabled global flags, missing/misclassified source configuration, inactive source, then latest failed fetch. available:true means configured, enabled and not currently failed; it can have null lastSuccessfulFetch before first ingestion. A quiet source is not given a fabricated recent publication. Explicit mock mode supplies normal/paused/stale catalogue and optional-marker Article/source fixtures; its loader is forbidden outside non-production dev:mock. Exact pre-implementation examples: backend/src/mocks/data/v24-official.json. No personal export group, new scene type, push, email or hardware action is introduced. FRONTEND-TODO.md covers source badges/catalogue states.

## Phase2.4: source-linked multi-outlet extractive summaries (specified first)

Existing Article/event/coverage/digest/export shapes are unchanged. This API selects2–3 unchanged sentences from already-stored RSS summaries for story clusters covered by at least3 canonical outlets. It never writes generated prose, translates sentences, fetches publisher bodies or calls a model/provider. Original language and article links remain visible. Canonical outlet/URL eligibility matches v22 coverage, including merge aliases, matching real/fixture origins and global curation.

| Method/path                     | Strict input/auth                                              | Exact response                                                                                |
| ------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| GET /news/stories/:id/summary   | public; no query                                               | StorySummaryResponse; missing/hidden/wrong-origin404 SUMMARY_NOT_FOUND                        |
| POST /devices/:id/story-summary | paired bearer + captured X-Hommik-Generation; {storyId:string} | StorySummaryResponse plus {generation:integer>=0}; before/after transactional ownership fence |

```ts
SummarySentence = {
 articleId:string,outletId:string,sourceId:string,sourceName:string,url:string,
 language:string|null,publishedAt:ISO8601,text:string,start:integer>=0,end:integer>0
};
StorySummaryResponse = {
 storyId:string,title:string,mode:"extractive",algorithm:"rss-mmr-2",
 outletCount:integer,candidateOutlets:integer,selectedOutlets:integer,
 sentences:SummarySentence[],text:string,available:boolean,
 reason:null|"INSUFFICIENT_OUTLETS"|"INSUFFICIENT_SOURCE_TEXT",
 selectionTruncated:boolean,notice:Text3,updatedAt:ISO8601,stale:boolean
};
```

Each text is an exact substring of its current stored Article.summary: start/end are JavaScript UTF-16 offsets, end exclusive. No punctuation, prefix, ellipsis, translation or inferred fact is added. Sentences retain their source language; Text3 localizes the explanation/notice only. Root text is exactly sentences.map(text).join(" "), in publication/article-id/offset order. URLs are original validated HTTP(S) links. Root title is the latest eligible article title, as in coverage. No source/party reliability, independence or political score is exposed.

outletCount counts eligible distinct canonical outlets, even if some have no usable summary. candidateOutlets counts outlets with at least one usable complete RSS sentence. available:true requires at least3 cluster outlets and2–3 selected sentences from distinct outlets; selectedOutlets equals the sentence count. With fewer3 cluster outlets, return200/available:false/INSUFFICIENT_OUTLETS. With insufficient usable/non-redundant text from at least2 outlets, return200/available:false/INSUFFICIENT_SOURCE_TEXT. Both unavailable states have selectedOutlets:0, sentences:[], text:"". The API never invents a fallback multi-source summary.

A live-data check found an upstream cluster joining different developments through shared background context. Algorithm rss-mmr-2 therefore admits sentence candidates only from the latest eligible article and articles whose headlines directly match that latest headline under the existing conservative event-signature matcher; summary/background text cannot create this link. This prevents a transitive topic cluster from producing a misleading multi-source narrative. Original outletCount still describes the full stored cluster; candidateOutlets describes this narrower usable cohort. If fewer2 qualifying outlets have usable text, return INSUFFICIENT_SOURCE_TEXT. Cross-language headlines with no lexical event match may deliberately be unavailable; no translation/model is used to infer agreement. This is a conservative filter, not factual verification. Its algorithm/cache key changed so earlier unqualified cached selections cannot be served.

Selection uses deterministic language-aware sentence boundaries, et/en stopword removal, TF-IDF vectors and maximal marginal relevance (lambda0.7). The relevance centroid gives equal weight to outlets; one canonical outlet contributes at most one selected sentence. Near-duplicate sentences are excluded. This is lexical redundancy reduction, not multilingual semantic understanding or factual verification; cross-language paraphrases can repeat facts. Text is quoted from RSS, whose claims can be wrong or incomplete. Complete sentences are40–500characters with at least6 word/number tokens; obvious read-more/subscription boilerplate, markup and ellipsis-truncated endings are omitted. No body text is retrieved.

At most5000 eligible stored candidate articles/100 outlets are processed; excess returns503 SUMMARY_CAPACITY_BOUND, never misleading totals. Sentence selection retains at most20 usable sentences per outlet (newest article first, then original sentence order), then a round-robin pool of at most400 across outlets. selectionTruncated:true states when either candidate bound dropped usable text; it never changes outletCount. Deterministic MMR ties use publication time/article id/offset. All final quotes remain2–3 original sentences from distinct canonical outlets.

New data.summaries flag (47 keys total) and data.news gate fresh/stale reads and paired calls. Cache freshness60seconds, failed-reload real fallback at most7days. Cache keys include origin and algorithm version; payload snapshots hash selected articles plus the latest headline anchor, including when that anchor's summary was not selected. Current origin, story/curation, every contributing eligible article id and selected/anchor hashes are rechecked before either fresh/stale reply. Changed/hidden/moved source text invalidates the cached selection; an unsafe fallback is503 SUMMARY_SOURCES_CHANGED or SUMMARY_UNAVAILABLE. A database outage is503. No fixtures enter real mode, even in a shared test database. Personal feed suppressions do not rewrite these public source facts, and no actor/saved/engagement fields enter the content cache.

The paired route and agent7.2.9 own-device POST proxy are online-only. The caller supplies the generation captured when the view was composed; checks run before and after work, including failed work. An old response cannot expose or purge a later pairing. No broader account/news scope, UI code, external key, runtime provider, migration or personal export group is added.

Exact pre-implementation examples: backend/src/mocks/data/v23-summary.json (available/device/insufficient-outlets/insufficient-text/stale plus the self-authored source summaries and request). The explicit mock loader seeds fixture-summary-story; real mode rejects the loader. No new external data source or licence is introduced: existing publisher/RSS content rights still apply, and extraction does not grant redistribution rights. Source labels and original URLs must be retained. FRONTEND-TODO.md describes the story/device presentation.

## Phase2.3: factual story coverage comparison (specified first)

Existing Article/event/digest/export shapes are unchanged. Coverage is available for any stored story cluster, including ones without a globe location. Counts describe currently eligible stored articles from distinct canonical outlets, not political positions, trust or independence. All public headline text retains its article id, publisher name and original URL.

| Method/path                     | Strict input/auth                                              | Exact response                                                                                           |
| ------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| GET /news/stories/:id/coverage  | public; no query parameters                                    | CoverageResponse; resolves merge aliases;404 COVERAGE_NOT_FOUND for missing/hidden/wrong-origin stories  |
| POST /devices/:id/coverage      | paired bearer + captured X-Hommik-Generation; {storyId:string} | CoverageResponse plus {generation:integer>=0}; before/after transactional ownership fence                |
| GET /reference/coverage-regions | public static reference; no query                              | CoverageRegionReference; independent of news/coverage flags so the licensed derivative remains available |

```ts
CoverageAttribution = {
  name:"mledoze/countries",url:"https://github.com/mledoze/countries",
  license:"ODbL-1.0",licenseUrl:"https://opendatacommons.org/licenses/odbl/1-0/",
  dataUrl:"/api/v1/reference/coverage-regions"
};
CoverageRegion = "estonia"|"europe"|"americas"|"asia"|"africa"|"oceania"|"antarctica"|"unknown";
CoverageHeadline = {
  articleId:string,title:string,url:string,sourceId:string,sourceName:string,
  language:string|null,publishedAt:ISO8601,publishedAtEstimated:boolean,firstSeenAt:ISO8601
};
CoverageOutlet = {
  id:string,name:string,sourceIds:string[],sourceNames:string[],countryIso2:string|null,
  region:CoverageRegion,firstReportedAt:ISO8601,firstReportedEstimated:boolean,
  firstObservedAt:ISO8601,articleCount:integer,headlines:CoverageHeadline[],headlinesTruncated:boolean
};
CoverageResponse = {
  storyId:string,title:string,outletCount:integer,articleCount:integer,
  firstReportedAt:ISO8601,latestReportedAt:ISO8601,
  outlets:CoverageOutlet[],
  regions:{id:CoverageRegion,name:Text3,outletCount:integer,outletIds:string[]}[],
  notice:Text3,attribution:CoverageAttribution,updatedAt:ISO8601,stale:boolean
};
CoverageRegionReference = {
  version:1,mappings:{iso2:string,region:"Europe"|"Americas"|"Asia"|"Africa"|"Oceania"|"Antarctic"}[],
  attribution:CoverageAttribution,sourceSha256:string,updatedAt:ISO8601,stale:false
};
```

Source ids are grouped through the existing canonical outlet mapping: ERR et/en count once, Postimees/Delfi language editions count once, BBC world/business count once. Coverage labels use the earliest included article's actual source name; sourceNames preserves all included edition names. Identical normalized URLs within an outlet count once. Usable HTTP(S) headline links and matching data origin are required. No publisher body is fetched or stored by these endpoints. ArticleCount is the eligible deduplicated stored count; inactive historical feed articles remain facts, subject to global curation.

Outlets are ordered by earliest included RSS publication time then id. Each shows at most10 earliest headlines ordered by publication time/id; headlinesTruncated states when more eligible articles exist. firstReportedEstimated reflects the earliest retained timestamp's existing estimate marker. firstObservedAt is the earliest stored firstSeenAt. These are dataset observations/claims, never proof that an outlet reported an event first. Root title is the latest eligible article title; root times/counts are computed across the same deduplicated dataset. Maximum5000 articles/100 outlets; exceeding the bound returns503 COVERAGE_CAPACITY_BOUND instead of misleading truncated totals.

Region groups are disjoint: Estonia is separate from other Europe. Publisher geography comes only from NewsSource.countryIso2 and the pinned reference table, never article location, language or a guessed audience. Missing/unrecognized/conflicting country metadata for language editions becomes countryIso2:null/region:unknown. Reference groupings are descriptive, not a sovereignty/recognition or political judgement. No outlet/party bias, reliability or quality score is returned. Personal feed suppressions do not rewrite the public coverage facts; global hiding does.

New data.coverage flag (46 keys total) and existing data.news govern coverage reads, cached replies and device requests. Disabled/unavailable rules return the standard503 error. Cache freshness60seconds, stale real fallback at most7days on a failed dataset reload; origin and current story/article visibility are rechecked before either fresh or stale data is returned. If those safety checks cannot run, return503 instead of exposing a hidden item. A full database outage returns503. No fixtures or synthetic counts enter real paths. No actor, saved-state or listening/engagement field is cached. Device submission is online-only, scoped to its own screen and cannot return or purge a previous pairing's context. Agent7.2.8 adds the protected coverage proxy; no UI behavior is implemented here.

GET /reference/coverage-regions supplies the250-row machine-readable derived lookup without a runtime upstream dependency. The upstream mledoze/countries JSON, README and ODbL licence returned200; the source hash matches the repository's existing verified gazetteer source. Attribution and ODbL URI are included in reference/coverage responses and the shipped table. Commercial database use is permitted subject to the licence conditions, including notices/share-alike and making the derived lookup available. Existing publisher/RSS content rights remain separate; this classification does not grant news redistribution rights. Source evidence: backend/verification/coverage-region-source.json. No account, payment or new live provider is required.

Exact pre-implementation examples: backend/src/mocks/data/v22-coverage.json (normal/device/stale/reference). The explicit mock loader seeds the known fixture-coverage-story with four articles from three outlets; real mode never imports/seeds these fixtures. No migration or personal export group is needed.

## Phase2.2: bounded Estonian narration with browser fallback (specified first)

All existing Article, briefing, digest10 and export19/57-group shapes remain unchanged. Agent7.2.7 adds scoped narration metadata and online-only audio transport. No automatic playback, speaker action, email or fleet message is performed by these endpoints.

`GET /events/:id/briefing/audio?lang=et` (public) returns NarrationResponse for the existing extractive briefing. `GET /me/digest/today/audio?lang=et` requires a session and returns NarrationResponse for the public news-headline portion of that morning digest. It does not send calendar/household/portfolio, selected-city weather or personal energy settings to a speech provider. Original RSS quotations can retain their source language; language et identifies the narrator/template locale. No silent generated translation or invented sentence is added.

`POST /devices/:id/narration` requires a paired device bearer and the captured X-Hommik-Generation. Strict body is `{kind:"event",eventId:string}` or `{kind:"digest"}`. It returns NarrationResponse plus `{generation:integer>=0}`; transactional account/ownership fences run before work and before returning either success or an error. The authenticated local proxy allows only the current screen; no general account/news bypass or offline replay is added.

`GET /narration/audio/:id` returns binary audio/wav; id is64 lowercase hexadecimal characters. It is an opaque content-cache identifier, not authentication. Assets contain public RSS/extractive material only, no account/device identity or private digest content. Before every read, recheck matching real/fixture origin, news/narration/provider flags, current article content hashes and global curation; missing, removed, changed or hidden source text returns404 NARRATION_NOT_FOUND. Expired/missing files return404; disabled provider/configuration returns503. Cache-Control:no-store; Content-Length is exact; X-Hommik-Stale:true indicates retained real audio after a failed regeneration/expired freshness. No HTTP Range support is promised. Device credentials may fetch this public-content asset through the own authenticated local agent, with an in-flight generation check and no offline binary cache.

`NarrationResponse` is exactly:

```ts
{
  kind:"event"|"digest", contextId:string, language:"et",
  text:string, //unchanged concatenation of segments, bounded24000characters
  segments:{text:string,articleIds:string[]}[], //every nonempty segment has source article ids
  audio:{id:string,url:string,contentType:"audio/wav",bytes:integer,
    sha256:string,durationSeconds:number,expiresAt:ISO8601}|null,
  available:boolean, //true iff ready usable audio is present
  reason:null|"FEATURE_DISABLED"|"FLAGS_UNAVAILABLE"|"NOT_CONFIGURED"|
    "LICENSE_REQUIRED"|"AUDIO_PENDING"|"UPSTREAM_UNAVAILABLE"|
    "TEXT_TOO_LONG"|"DISK_LOW"|"CAPACITY_EXCEEDED",
  fallback:{available:boolean,language:"et-EE"},
  notice:Text3,updatedAt:ISO8601,stale:boolean
}
```

No ready audio returns200 with available:false, the original traceable script and an explicit reason; browser speech fallback is independently flagged. Missing events return404 EVENT_NOT_FOUND; no synthetic event is projected in real mode. Digest selection uses existing stored/current public news, subject to current preferences/curation. Audio is public content-addressed data, not a personal listening history or an analytics event. GET metadata may enqueue synthesis; it returns promptly instead of waiting for a long model call. No client arbitrary text, URL, voice or private script is accepted. Scripts longer than8000characters use TEXT_TOO_LONG + browser fallback instead of silent truncation; source text remains intact.

Cache state lives in ApiCache; real WAV files live only under configured NARRATION_DIR. Keys include origin, speaker, full script and article content hashes. Freshness7days; hard expiry14days, with real-only stale fallback while sources/policy still match. Durable pending work is processed by the monitored narration job, one global lease, on demand and once/minute, at most4 scripts/50seconds per run. It is public-data cache work governed by global provider flags; per-user/device flags prevent enqueuing/consuming at request time. No actor identifier is retained in the public cache. Provider calls are fixed-URL POSTs with8second timeouts, bounded retries/backoff and shared Retry-After/rate budgets. Input text is not logged. Max WAV16MiB/600seconds, known PCM/float formats only; format-compatible chunks are joined safely. Audio cleanup every15minutes removes expired files and bounds this dedicated cache to64MiB. Files are written atomically; disk below100MiB returns DISK_LOW. A missing file never turns into fixture audio in real mode.

New flags (45 total): data.narration, integration.tartunlp-tts, narration.browser-fallback. TARTU_TTS_ENABLED defaults true but **TARTU_TTS_USE_APPROVED defaults false**, so hosted synthesis is unavailable/LICENSE_REQUIRED until the operator has verified/recorded permission for the intended deployment. TARTU_TTS_API_KEY is optional; NARRATION_DIR defaults ./var/narration. Invalid optional TTS config disables its provider with a warning and leaves core startup usable. These configuration flags do not themselves grant a licence. The browser fallback does not call this hosted API; its actual engine/network behavior depends on the selected browser voice and must be explained by the frontend.

Verified source: https://api.tartunlp.ai/text-to-speech/openapi.json (API3.0.2), GET /text-to-speech/v2 speaker list and POST /text-to-speech/v2 with speaker mari/speed1 returned200 audio/wav for self-authored harmless text. API code is MIT. Its hosted terms explicitly prohibit commercial use without prior written consent and prohibit political/military purposes; proposed editorial use requires operator rights review. The FastPitch model card is CC-BY-NC-SA4.0, so no commercial model grant is inferred. Attribution: TartuNLP, University of Tartu, https://tartunlp.ai/. Inputs are retained for service improvement. Only already-public source snippets are eligible; no private morning data is sent. No model weights are downloaded or hosted here. Free browser speech is the default usable fallback while permission is absent. Evidence and full licence/attribution gaps are in DATA-SOURCES.md.

Exact fixtures: backend/src/mocks/data/v21-narration.json and its genuine self-authored test-synthesis WAV under data/audio/v21-example.wav. The binary is noncommercial test material and is never imported/served by real mode. Static ready/pending/unavailable/stale examples support frontend development; the explicit mock loader supplies the example asset and known fixture event. Mock synthesis never calls a provider.

## Phase2.1: cached headline/RSS-summary translation (specified first)

Existing Article, news/event/feed, export19/57-group and digest10 shapes remain unchanged. Agent7.2.6 adds a scoped translation proxy. Translation is an explicit separate lookup; original Article rows are never overwritten. Only existing public, visible, matching-origin news articles can be requested. No arbitrary text/URL, article body, feedback comment, calendar or household content is accepted. Global curation is checked before returning either original or cached translated text; missing/hidden/wrong-origin ids are indistinguishable.

```ts
TranslationLanguage = "et" | "ru";
TranslationReason =
  null |
  "FEATURE_DISABLED" |
  "FLAGS_UNAVAILABLE" |
  "NOT_CONFIGURED" |
  "UPSTREAM_UNAVAILABLE" |
  "MODEL_NOT_INSTALLED" |
  "UNSUPPORTED_LANGUAGE";
TranslationItem = {
  articleId: string,
  original: { title: string, summary: string, language: string | null }, //source ISO language, lowercase
  targetLanguage: TranslationLanguage,
  translation:
    {
      title: string,
      summary: string,
      language: TranslationLanguage,
      machineTranslated: true,
      provider: "tartunlp" | "argos",
      attribution: { name: string, url: string },
    } | null,
  available: boolean,
  reason: TranslationReason,
  updatedAt: ISO8601,
  stale: boolean,
};
```

| Method/path                      | Strict input/auth                                                           | Exact response                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| GET `/news/:id/translation`      | public; required language query et or ru                                    | TranslationItem plus {notice:Text3}; unknown/hidden id404 TRANSLATION_ARTICLE_NOT_FOUND          |
| POST `/news/translations`        | public; {articleIds:string[],language:TranslationLanguage};1..20 unique ids | {items:TranslationItem[],notFound:string[],notice:Text3,updatedAt,stale}; respective input order |
| POST `/devices/:id/translations` | paired device bearer, captured X-Hommik-Generation; same batch body         | same batch response plus {generation:integer>=0}; before/after ownership fence                   |

The agent proxies only its own device endpoint and forwards the generation captured when the view was composed. A late response cannot clear a newer pairing. No translation batch is cached/offline-replayed by the agent; the renderer keeps original feed text while offline. No broader news/account bypass is added to device credentials.

Title/summary are the existing bounded RSS fields (at most500/1500characters); no full article is fetched. Source languages et/en are supported; others return available:false/UNSUPPORTED_LANGUAGE with originals intact. When original language already equals the target, available:true, reason:null and translation:null indicate that no machine translation was needed or counted. Successful output always carries machineTranslated:true and its provider credit. The localized notice explains that translation can contain mistakes and originals remain available. No reliability score or political assessment is generated.

Failed upstreams use only matching real cached translations with stale:true. A cold unavailable result is available:false with translation:null and an explicit reason, never an English-copy/fake translation. UpdatedAt is the cache fetch time for translated data or the original article's fetchedAt otherwise. Bulk stale is true when any item is stale. No unavailable result is cached as successful translation. ApiCache keys include content hash, target, real/fixture origin and permitted-provider policy; changed/hidden content and a disabled provider cannot be resurrected through a cache hit. Translation cache TTL is30days. Expired cache entries can be purged through the existing retention job. No personal export group/migration is added.

New flags (42 total) are `data.translations`, `integration.tartunlp-translation` and `integration.argos-translation`; data.news still gates all news text. Hosted translation is enabled by TARTUNLP_ENABLED (default true); optional TARTUNLP_API_KEY is sent only as an upstream header. Local fallback requires TRANSLATION_LOCAL_URL and TRANSLATION_SERVICE_TOKEN. Invalid optional configuration disables its provider with a warning instead of preventing the core API from starting. TRANSLATION_TIMEOUT_MS defaults7000 and is bounded200..8000. Calls retry with bounded backoff, respect provider Retry-After/cooldowns and use real cached fallback; total work is bounded. Hosted requests are conservatively limited to one/second across replicas. With local fallback configured, the hosted attempt budget is at most3500ms, reserving part of the7500ms fill deadline for the local worker; the outer cache-fill wait is7800ms. Batch texts are grouped by source language. Input bodies never enter logs; health/quality entries contain only outcomes/counts. Public translation requests are limited60/minute per account/network (device credentials retain their existing account API restrictions).

The new separate first-party Python service lives at `/translation`, with no public proxy. Its internal endpoints require a constant-time bearer check against TRANSLATION_SERVICE_TOKEN (>=32characters), including health. It uses installed Argos/OpenNMT packages only, forces the local model provider/sentence-splitting configuration, and never downloads packages/models or contacts an LLM on a request. Missing library/models are truthful unavailable503s. The worker reads installed package tokenizers and invokes CTranslate2 directly with a local punctuation/newline splitter; it does not use the unsupported SDK1.11 NONE translation path or sentence-model auto-downloads. At most one inference is in progress; a client timeout does not free the inference slot until the worker actually finishes. Text/model results are bounded and temporary; the Node backend owns persistent caching. Worker env additionally documents ARGOS_PACKAGES_DIR and CPU thread limits.

```ts
GET /health //internal translation service
  -> {available:boolean,reason:null|"NOT_CONFIGURED"|"MODEL_NOT_INSTALLED",
      provider:"argos",engineVersion:string|null,
      pairs:{source:"et"|"en"|"ru",target:"et"|"ru"}[]};
POST /translate //internal, strict JSON
  {texts:string[],source:"et"|"en"|"ru",target:"et"|"ru"}
  //1..40 texts, each1..2000chars; combined<=40000chars, request body<=256KiB
  -> {translations:string[],provider:"argos"}; //same order/count, each<=8000chars
//errors: {error:{code:string,message:string}};400 validation,401 auth,
//429 inference busy,503 not configured/model absent/inference failure/timeout
```

Exact frontend/API and internal-service fixtures are `backend/src/mocks/data/v20-translations.json` and `/translation/tests/fixtures/protocol.json`. Only the explicit non-production dev:mock loader seeds mock articles/cache rows; real paths never import fixtures. The Python production worker has no fixture fallback.

Source verification: live OpenAPI/config and scalar/batch en->et/en->ru POSTs returned200 at `https://api.tartunlp.ai/translation/v2`, using domain `general`. The README's `auto` domain returned422 and is not used. API software is MIT (University of Tartu); public hosted service commercial permission/SLA is **unclear**, not inferred from that code licence. Credit: **TartuNLP, University of Tartu** linked to `https://tartunlp.ai`. Its current [data policy](https://tartunlp.ai/data-protection-policy) says inputs are retained for service improvement; the old terms URL only serves the SPA shell. Only public RSS excerpts are sent. Publisher summary/derivative rights and commercial hosted use remain owner pre-launch checks; no private fields are shared.

Argos1.11.0, its MIT/CC0 software/model-index notices and en<->et/en<->ru1.9 package URLs were reachable; all four package HEADs returned200. Credit **Argos Translate** with its project link; retain dependency/package notices. Package-level model redistribution notices must be checked when installing; weights were not downloaded here. The four compressed packages alone total about634MiB, exceeding current safe free space, before dependencies/unpacking. The fallback is built with missing-model status and tests; actual model installation/inference acceptance and Docker build await storage. No account, payment or publisher-body fetch is involved. Evidence and precise attribution/licence gaps are maintained in DATA-SOURCES.md.

## Phase1.9: localized release notes after OTA (specified first)

Public notes are separate from the existing DeviceRelease OTA artifact/rollout table. Publishing notes never uploads, installs or enables a bundle and never pushes a fleet message. No production note is seeded. The new Release table uses real/fixture separation and immutable version/channel/text. Exact fixtures: `backend/src/mocks/data/v19-releases.json`; the portable mock is upgraded to19 before implementation. Existing digest content remains10.

```ts
ReleaseInput = {
  version:string, //canonical semantic version without build metadata, <=80 characters
  channel:"stable"|"beta",
  title:Text3, //1..160 characters per language
  notes:{et:string[],en:string[],ru:string[]}, //1..10 plain-text bullets,1..500 chars each; equal counts
  publishedAt:ISO8601 //at most30days ahead; no more than5years in the past
};
ReleaseNote = ReleaseInput & {id:string};
ReleaseList = {releases:ReleaseNote[],nextCursor:string|null,updatedAt:ISO8601,stale:boolean};
DeviceReleaseNotes = {
  releases:ReleaseNote[],version:string,channel:"stable"|"beta",generation:integer>=0,
  available:boolean,reason:null|"FEATURE_DISABLED"|"FLAGS_UNAVAILABLE",
  updatedAt:ISO8601,stale:boolean
};
```

| Method/path                                  | Input/auth                                                                                                                                                | Exact response                                                                      |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| GET `/releases`                              | public; optional `since` ISO8601 exclusive publication time, `version` exact semver, `channel`stable(default)/beta, `cursor` id, `limit`1..100(default20) | ReleaseList, newest publication/id first; only published rows                       |
| POST `/admin/releases`                       | verified enabled admin; ReleaseInput                                                                                                                      | 201 `{release:ReleaseNote,updatedAt,stale}`; audited; unique origin/version/channel |
| GET `/devices/:id/releases`                  | paired device bearer; required `version` runtime agent semver, optional `channel`stable(default)/beta                                                     | DeviceReleaseNotes; only unseen published notes for that exact version/channel      |
| POST `/devices/:id/releases/:releaseId/seen` | paired device bearer, captured `X-Hommik-Generation`; `{version:string,channel:"stable"                                                                   | "beta"}`                                                                            | 204; idempotent acknowledgement, only the matching published release |

Public reads cache60s with stale real fallback and always re-filter future publication times. Private reads use no-store and no offline/stale assignment/ack fallback; database failures are typed503. A new39th `device.release-notes` feature flag gates private offers (empty unavailable response when disabled), while an already displayed note can still be acknowledged after disabling. No flags change the existing OTA selection or rollback safety. Runtime version is self-reported by an authenticated agent; it is not hardware attestation or proof of rendering. Unknown release404 RELEASE_NOT_FOUND; duplicate publication409 RELEASE_CONFLICT; mismatched version/channel409 RELEASE_MISMATCH. All inputs are strict and errors localized in et/en.

Acknowledgements store releaseId/deviceId/current ownership generation/seenAt, unique per tuple, and cascade on device/release deletion. They are cleared on unpair/account erasure, so an old owner's view cannot hide a new owner's notes. Account export is now **schemaVersion19**, with57 groups: the previous56 plus `releaseAcknowledgements` containing `{releaseId,deviceId,generation,seenAt}` for the requester's currently owned device generations. No provider secret/salt is added. Acknowledgements older than13calendar months expire through privacy retention; versioned public notes remain public product documentation.

The agent7.2.5 local API additionally uses its existing local bearer/cookie and origin protection:

```ts
GET /local/release-notes -> {
  releases:ReleaseNote[],version:string,generation:integer|null,
  available:boolean,
  reason:null|"NOT_PAIRED"|"UPDATE_NOT_CONFIRMED"|"OFFLINE"|"FEATURE_DISABLED"|"FLAGS_UNAVAILABLE",
  updatedAt:ISO8601,stale:false
}
POST /local/release-notes/:id/seen //{}, captured X-Hommik-Generation ->204
```

The agent records its last observed runtime version. A fresh installation establishes a baseline without showing notes. A later version change (or the existing stored awaiting-supervisor target matching this runtime) queues this version. Offers require the independent OTA guard's healthy status/version and no pending version; testing/failed/rolled-back bundles cannot offer notes. An empty lookup keeps eligibility for delayed publication. Local acknowledgement requires a note offered under the same runtime/owner generation, then proxies the backend's idempotent204. Offline/error responses never claim acknowledgement. Only the renderer decides when a note was visibly shown and calls ack afterward. Repeated polls/restarts after a successful ack offer no note; a crash before ack can repeat an offer, so exactly-once visual display is not claimed. A backend receipt is a client assertion, not an impression or analytics conversion. No browser/UI or physical OTA action is implemented by this item.

## Phase1.8: consented device/user experiments (specified first)

All paths below are under `/api/v1`. Existing endpoint shapes, including privacy export17/56 groups and digest10, stay as documented. Every object is strict; unknown fields fail400. New exact fixtures: `backend/src/mocks/data/v18-experiments.json`; production paths never load them. Real/fixture experiments, counters, ledgers and cached results are separated. No real experiment is seeded or automatically launched.

```ts
ExperimentVariant = {
  id: "a" | "b",
  weightBps: integer, //1..9999; the two weights sum10000
  sceneOrder: SceneType[] | null,
  durationSec: integer | null
};
ExperimentInput = {
  key: string, //^[a-z][a-z0-9-]{2,63}$; unique per real/mock origin
  title: {et:string,en:string,ru:string}, //1..160 characters each
  unit: "user" | "device",
  kind: "scene_order" | "scene_duration",
  conversion: "tap" | "qr.scan" | "feature.use",
  startsAt: ISO8601,
  endsAt: ISO8601, //after start; duration <=28days
  variants: [ExperimentVariant,ExperimentVariant]
};
Experiment = ExperimentInput & {
  id:string,status:"draft"|"running"|"paused"|"completed",
  active:boolean,revision:integer,createdAt:ISO8601,updatedAt:ISO8601
};
ExperimentAssignment = {
  experimentId:string,key:string,title:Text3,unit:"user"|"device",
  kind:"scene_order"|"scene_duration",variant:ExperimentVariant,
  conversion:"tap"|"qr.scan"|"feature.use",endsAt:ISO8601,revision:integer
};
ExperimentReason = null | "CONSENT_REQUIRED" | "FEATURE_DISABLED" |
  "FLAGS_UNAVAILABLE" | "EXPERIMENT_INACTIVE";
ExperimentAssignments = {
  assignments:ExperimentAssignment[],available:boolean,reason:ExperimentReason,
  notice:Text3,updatedAt:ISO8601,stale:boolean
};
ExperimentEvent = {day:"YYYY-MM-DD",kind:"exposure"|"conversion"};
ExperimentReceipt = {
  counted:boolean,duplicate:boolean,available:boolean,reason:ExperimentReason,
  updatedAt:ISO8601,stale:boolean
};
ExperimentMetric = {
  variantId:"a"|"b",exposures:integer,conversions:integer,
  conversionRate:number|null, //0..1, null without exposures
  confidence95:{low:number,high:number}|null, //Wilson score,0..1
  sufficientSample:boolean //exposures>=30; descriptive threshold only
};
ExperimentResults = {
  experiment:Experiment,from:"YYYY-MM-DD",to:"YYYY-MM-DD",timezone:"UTC",
  unit:"subject_day",variants:ExperimentMetric[],
  days:{day:"YYYY-MM-DD",variants:ExperimentMetric[]}[],
  confidenceMethod:"wilson_95_descriptive",notice:Text3,
  updatedAt:ISO8601,stale:boolean
};
```

| Method/path                                          | Input/auth                                                                                                  | Exact response                                                  |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| GET `/admin/experiments`                             | verified enabled admin; optional `status`, `cursor` id and `limit`1..100(default20), descending creation/id | `{experiments:Experiment[],nextCursor:string                    | null,updatedAt,stale}`                    |
| POST `/admin/experiments`                            | admin; ExperimentInput; endsAt must be future and startsAt no more than30days ahead                         | 201 `{experiment:Experiment,updatedAt,stale}` (draft,revision1) |
| PATCH `/admin/experiments/:id`                       | admin; `{status:"running"                                                                                   | "paused"                                                        | "completed",expectedRevision:integer>=1}` | `{experiment:Experiment,updatedAt,stale}` |
| GET `/admin/experiments/:id/results`                 | admin; optional inclusive UTC `from`/`to`, default last28days, max31days, within retained13calendar months  | ExperimentResults                                               |
| GET `/me/experiments`                                | enabled cookie user                                                                                         | ExperimentAssignments                                           |
| POST `/me/experiments/:id/events`                    | cookie user; ExperimentEvent                                                                                | 202 ExperimentReceipt                                           |
| GET `/devices/:id/experiments`                       | current paired device bearer                                                                                | ExperimentAssignments plus `generation:integer>=0`              |
| POST `/devices/:id/experiments/:experimentId/events` | current paired device bearer, captured `X-Hommik-Generation`; ExperimentEvent                               | 202 ExperimentReceipt                                           |

Definition and assignment salt are immutable after creation. State changes use optimistic revision fencing; completed is terminal. A running interval cannot overlap another running experiment of the same kind/unit; pausing releases that slot. Running can be scheduled for a future start; `active` additionally requires startsAt<=now<endsAt. Expired experiments cannot be resumed. At most one order and one duration experiment can affect a given subject. No variants are applied automatically by the backend or agent; the frontend applies assignments only to enabled optional scenes, preserves omitted scenes and all fixed zones/critical alerts, and records an exposure only after actual display. Conversion means the declared interaction occurred after exposure; it does not mean an order, purchase or revenue. The frontend must never invent exposure/conversion events on fetch.

Assignment uses a purpose-separated HMAC of the immutable random experiment salt and authenticated user id or device id+ownership generation, then weighted basis-point buckets. It is stable across replicas/restarts with the same SESSION_SECRET. Clients cannot choose their variant, subject, weight or account. A transfer changes the device subject. A new experiment is required to change variants or weights; secret rotation also changes assignment and must end/restart affected experiments.

Both `data.experiments` (new38th catalog key) and `data.analytics` must permit the subject. Fresh account analytics consent is required and defaults off. GET performs no exposure logging. Missing consent/policy returns empty assignments or an ignored202 receipt with available:false and a reason; no counting writes. Device writes fence ownership generation inside the transaction. Private assignments use no-store and never stale-fallback to an old owner's/policy's assignment. Database failures use the existing typed503; aggregate results cache30s with stale real fallback.

To preserve aggregate-only analytics, the measurement unit is **subject-day**, not a unique lifetime person: one exposed and at most one converted subject per experiment/variant/UTC day. The submitted day must equal today's UTC day; conversion requires an earlier accepted exposure that day (409 EXPOSURE_REQUIRED otherwise). Repeated exposure/conversion is idempotent and duplicate:true; retries crossing UTC midnight must retain the old day and are rejected rather than recounting. An inactive experiment returns ignored202. The client cannot send content, arbitrary metrics or custom dimensions. Events are limited120/minute per authenticated subject. Separate user/device experiments cannot combine their denominators.

Only daily experiment/variant totals remain for13calendar months. A per-experiment/day purpose-separated HMAC dedupe ledger holds a variant and converted bit until that UTC day's start+48h; no raw user/device ids, event text, IP addresses, cross-experiment identifier or event-time history is stored. The existing analytics-retention job purges both. Opt-out immediately prevents new assignments/counts; unlinkable aggregates and short-lived retry ledgers follow their retention, as for v15. No personal export group is added. Wilson95% intervals are **descriptive**: repeated subject-days, self-selection, client reporting and simultaneous experiments violate simple independent-trial assumptions. Results do not declare a winner, statistical significance or causality; the notice explains this in et/en.

All admin reads/mutations are audited. Unknown id404 EXPERIMENT_NOT_FOUND; stale revision/state/overlap409 EXPERIMENT_CONFLICT; bad date/variant/range400 VALIDATION_ERROR. GET results and assignments expose no salt or HMAC. Mock seed launches only a fixture-origin device example; no real user, display, telemetry or external provider is contacted.

## Phase1.7: category opt-in and durable Web Push (specified first)

Operational journal follow-up (no endpoint/shape/version change): after atomically acquiring a new or expired job lease, its worker marks earlier same-name `running` JobRun records failed with `error:"JOB_INTERRUPTED"` and a finish timestamp. A currently held lease leaves those records untouched and a competing request is skipped. Final success is written in the same transaction as a fresh ownership/expiry check; a displaced worker records JOB_LEASE_LOST and cannot overwrite recovery with success or release its successor's lease. Skipped runs use identical start/finish times. No lease is forcibly unlocked and no ingestion/control action is rerun by reconciliation. Existing JobRun DTOs and mock routes remain unchanged; `backend/tests/fixtures/job-recovery.json` demonstrates the existing error-string field.

Provider Retry-After cooldowns are shared by hostname through the existing ApiCache, contain only an expiry timestamp, and are bounded to one hour. A cached cooldown defers a notice without consuming a network attempt. Ordinary404/410 subscription expiry and429 quota responses do not open the provider-outage circuit. Only real transport/service failures count toward that breaker. The internal quiet-hour deferral flag is separate from network retry state, so changing preferences cannot bypass a provider cooldown.

The existing `integration.web-push` flag remains; there are still37 catalogued keys. Valid VAPID public/private keys and a contact subject are required, read only from env. No push request is made in mock mode or acceptance against real services. The public/private VAPID pair is checked for P-256 consistency; an invalid/missing configuration is unavailable, rather than a provider500. `npm run push:keys` generates keys locally only when invoked by the operator. Subscription endpoints and authentication keys remain private.

```ts
PushCategory =
  "electricity" |
  "world" |
  "transport" |
  "calendar" |
  "household" |
  "automation" |
  "forecast" |
  "digest" |
  "system";
PushCategories = {
  electricity: boolean,
  world: boolean,
  transport: boolean,
  calendar: boolean,
  household: boolean,
  automation: boolean,
  forecast: boolean,
  digest: boolean,
  system: boolean,
};
PushReason = null | "NOT_CONFIGURED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE";
PushSettings = {
  categories: PushCategories,
  quietHours: { from: "HH:mm", to: "HH:mm" },
  timezone: IanaTimezone,
  vapidPublicKey: string | null,
  available: boolean,
  reason: PushReason,
  notice: Text3,
  updatedAt: ISO8601,
  stale: boolean,
};
PushSubscription = {
  id: string,
  service: "google" | "mozilla" | "apple" | "windows",
  createdAt: ISO8601,
  expiresAt: ISO8601 | null,
  lastSuccessAt: ISO8601 | null,
  lastErrorCode: null | "FAILED" | "RATE_LIMITED",
  active: boolean,
};
PushPayload = {
  id: string,
  category: PushCategory,
  title: string,
  body: string,
  url: string,
  createdAt: ISO8601,
}; // same-origin relative notification-centre URL only
```

| Endpoint                     | Authentication/input                                                                                             | Exact success response                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| GET `/me/push-settings`      | user                                                                                                             | `PushSettings`                               |
| PUT `/me/push-settings`      | user; `{categories?:Partial<PushCategories>,quietHours?:{from:"HH:mm",to:"HH:mm"}}`, at least one nonempty field | `PushSettings`                               |
| GET `/me/push-subscriptions` | user                                                                                                             | `{subscriptions:PushSubscription[],...Meta}` |

Versioned existing operations: `POST /me/push-subscriptions` still returns201 `{id:string}`, now accepts exactly `{endpoint:HTTPS,keys:{p256dh:base64url,auth:base64url},expirationTime?:number|null}`. expirationTime is the browser's Unix-millisecond expiry, if supplied; expired/invalid values return400. Keys must decode to an actual uncompressed P-256 public point and a16-byte authentication secret. At most10 subscriptions per account; overflow returns409 `PUSH_SUBSCRIPTION_LIMIT`. Provider hosts remain the existing Google/Mozilla/Apple/Windows allowlist, with no URL credentials/fragments/nonstandard ports; destinations are DNS-resolved, public-only and pinned on delivery. Registration enforces configuration/scoped flags and rechecks enabled owner under the account-access lock; another account's endpoint returns409 SUBSCRIPTION_IN_USE. Same-owner refresh replaces keys/expiry, increments revision and cancels deliveries captured for an older revision. DELETE `/me/push-subscriptions/:id` keeps its204 idempotent requester-only behavior. GET `/push/key` keeps `{enabled:boolean,publicKey:string|null}`, now truthfully applies validated configuration and the caller's effective flag without changing its shape.

All categories default false, including existing subscribers until explicit category opt-in. Browser permission and server category consent are separate. An authenticated enabled account can disable categories/adjust quiet hours without VAPID configuration. Settings reuse the canonical preferences timezone and quietHours; changes through either preferences or this endpoint stay consistent. Equal from/to disables quiet hours. Messages due during quiet hours wait until the next local quiet-hour end, respecting DST. No payload includes a calendar body/source URL, third-party asset or arbitrary target URL beyond the existing notification title/body the user opted into. The localized notice explains lock-screen visibility.

Category mapping is deterministic: notification types containing forecast → forecast; automation/home-action → automation; digest → digest; household/reminder/parcel → household; calendar → calendar; transport/flight/train → transport; price/electricity/interconnector → electricity; breaking/layer/country/keyword → world; other types → system. Existing producers enqueue only persisted requester-owned notifications. Reading a notice, disabling the account/category/flag, deleting/refreshing the subscription, or expiry cancels pending delivery before the next provider attempt. No test-send endpoint or arbitrary admin-send endpoint is added.

PushDelivery stores only notification/subscription references, captured subscription revision, status (`queued|sending|sent|failed|cancelled`), attempts, nextAttemptAt, expiresAt, completedAt and private lease fields. A per-minute monitored `push-delivery` job claims bounded batches with fenced leases and rechecks consent/ownership. Each bounded HTTPS attempt has DNS/connection/overall deadlines and a pinned agent; transient failures use backoff,429 honors a bounded Retry-After, and404/410 delete expired subscriptions and their queued deliveries. The inbox survives all failures. Five delivery attempts maximum; notices expire after24h, terminal records after30days; an hourly `push-cleanup` job also removes explicit browser-expired subscriptions. Payload text is UTF-8 bounded, content-checked and encrypted by the Web Push library. A service201 means provider acceptance, not proof the browser displayed it. Stable per-notification/subscription dedupe prevents repeated enqueues; ambiguous disconnects do not permit an exactly-once display claim.

Export is explicitly bumped to `additionalData.schemaVersion:17` with56 groups: add `pushPreferences` and `pushDeliveries` to the prior54. pushPreferences items are exactly `{categories:PushCategories,updatedAt:ISO8601}` or empty before storage. pushDeliveries items are exactly `{notificationId:string,subscriptionId:string,status:"queued"|"sending"|"sent"|"failed"|"cancelled",attempts:number,nextAttemptAt:ISO8601,expiresAt:ISO8601,completedAt:ISO8601|null,createdAt:ISO8601}` for the requester only, with no lease or payload. The existing pushSubscriptions group now explicitly uses the safe PushSubscription DTO above, omitting endpoint/auth/public encryption keys. Erasure cascades these linked records. Private credentials are never added to public/admin responses, exports, audit logs or errors. Exact new/changed endpoint and portable fixtures are committed first in `backend/src/mocks/data/v17-push.json` and `backend/src/mocks/data/v10-privacy.json`.

Verified primary references: [web-push library](https://github.com/web-push-libs/web-push), [MPL2.0 licence](https://github.com/web-push-libs/web-push/blob/master/LICENSE), [HTTP Push RFC8030](https://www.rfc-editor.org/rfc/rfc8030.html), [VAPID RFC8292](https://www.rfc-editor.org/rfc/rfc8292.html). The software permits commercial use subject to MPL notice/source obligations for covered files; vendor service terms/quotas remain separate. No vendor account is created, and no real subscription is contacted in verification. The browser permission/service-worker/display flow remains a frontend handoff.

## Phase1.6: localized email, unsubscribe and bounce suppression (specified first)

Existing auth, invitation, notification and preferences endpoint shapes stay unchanged. All outgoing mail uses an SMTP provider interface with bounded attempts, localized text/HTML templates, metadata-only delivery records and the existing scoped `integration.email` flag. SMTP acceptance means accepted by the relay, not delivery to an inbox. No real email is sent in acceptance runs. Missing SMTP yields available:false; mock fixtures are explicit mock mode only. No additional feature key is introduced.

```ts
EmailCategory = "digest" | "alerts" | "invites" | "weeklyRecap";
EmailCategories = {
  digest: boolean,
  alerts: boolean,
  invites: boolean,
  weeklyRecap: boolean,
};
EmailTemplate =
  "verification" | "reset" | "digest" | "alert" | "invite" | "weekly-recap";
EmailStatus = "sending" | "accepted" | "failed" | "suppressed" | "bounced";
EmailReason =
  null |
  "NOT_CONFIGURED" |
  "FEATURE_DISABLED" |
  "FLAGS_UNAVAILABLE" |
  "HARD_BOUNCE" |
  "COMPLAINT";
EmailSettings = {
  categories: EmailCategories,
  suppressed: boolean,
  available: boolean,
  reason: EmailReason,
  notice: Text3,
  updatedAt: ISO8601,
  stale: boolean,
};
EmailDelivery = {
  id: string,
  template: EmailTemplate,
  language: "et" | "en",
  status: EmailStatus,
  attempts: number,
  createdAt: ISO8601,
  updatedAt: ISO8601,
  acceptedAt: ISO8601 | null,
  lastError:
    null |
    "SMTP_FAILED" |
    "SUPPRESSED" |
    "HARD_BOUNCE" |
    "SOFT_BOUNCE" |
    "COMPLAINT",
};
EmailSuppression = {
  id: string,
  category: EmailCategory | "all",
  reason: "unsubscribe" | "hard_bounce" | "complaint",
  createdAt: ISO8601,
  expiresAt: ISO8601,
};
EmailBounce = {
  eventId: UUID,
  deliveryId: UUID,
  type: "hard" | "soft" | "complaint",
  occurredAt: ISO8601,
};
```

| Endpoint                               | Authentication/input                                                                          | Exact success response                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------- |
| GET `/me/email-settings`               | user                                                                                          | `EmailSettings`                                                                     |
| PUT `/me/email-settings`               | user; `{categories:Partial<EmailCategories>}` with at least one key                           | `EmailSettings`                                                                     |
| GET `/email/unsubscribe?token=`        | opaque bearer token, no session required                                                      | `{category:EmailCategory,canUnsubscribe:true,notice:Text3,...Meta}`; read-only      |
| POST `/email/unsubscribe?token=`       | same token; `{confirm:true}` JSON or URL-encoded `List-Unsubscribe=One-Click`                 | `{category:EmailCategory,unsubscribed:true,...Meta}`                                |
| POST `/email/bounces`                  | authenticated relay adapter; EmailBounce body and signature headers below                     | 202 `{accepted:boolean,duplicate:boolean,...Meta}`; unknown delivery accepted:false |
| GET `/admin/email/deliveries`          | verified admin; `status?:EmailStatus,template?:EmailTemplate,cursor?:string,limit?:1..100=20` | `{items:EmailDelivery[],nextCursor:string                                           | null,...Meta}`                               |
| GET `/admin/email/suppressions`        | verified admin; `reason?:"unsubscribe"                                                        | "hard_bounce"                                                                       | "complaint",cursor?:string,limit?:1..100=20` | `{items:EmailSuppression[],nextCursor:string | null,...Meta}` |
| DELETE `/admin/email/suppressions/:id` | verified admin; suppression id                                                                | 204; idempotent and audit-logged; does not send mail or opt in a category           |

Digest/alert consent stays synchronized with the existing preferences' digest email channel and emailEnabled; neither endpoint may resurrect an opt-out. Before a new email settings row exists, these two fields inherit those preferences; invites defaults true for explicitly requested household invitations and weeklyRecap defaults false. The new settings govern actual delivery. Disabling a category remains possible without SMTP. Enabling one's category clears only that category's unsubscribe suppression for that account's address; hard-bounce/complaint suppression requires audited administrator release. Verification/reset are transactional and cannot be list-unsubscribed; global hard-bounce/complaint suppression still blocks them. Recipient language comes from the recipient account, falling back to the sender's language for a pending household invite and et otherwise. Weekly-recap templates accept only validated real recap text; the weekly recap producer remains Phase4.7.

Every nontransactional message has a localized unsubscribe footer and List-Unsubscribe HTTPS URI. Tokens are authenticated AES-GCM opaque payloads containing the address/category/expiry, valid365days; no email address, user id or plaintext token is stored in delivery metadata or server paths. GET never unsubscribes (mail scanner safe). POST changes only the token's category, idempotently; email providers can POST without cookies/Origin. This token-only path ignores session cookies for authority and is exempt from cookie-origin checks; other mutation protections remain. The one-click header is emitted only in production HTTPS deployments with `SMTP_DKIM_SIGNED=true`, an operator assertion that the relay signs both list headers as RFC8058 requires. Otherwise the ordinary List-Unsubscribe link remains and the frontend confirmation flow handles manual clicks. Invalid/expired tokens return400 `EMAIL_LINK_INVALID`.

The provider's bounce adapter normalizes its verified events to EmailBounce. It sends `X-Hommik-Timestamp` (Unix seconds, ±300s) and `X-Hommik-Signature: v1=HEX_HMAC_SHA256(SMTP_BOUNCE_SECRET, timestamp + "." + JSON.stringify({eventId,deliveryId,type,occurredAt}))`, with keys exactly in that order and the validated strings unchanged. The secret must have at least32 characters. Bad signatures return401 `EMAIL_BOUNCE_UNAUTHORIZED`; missing secret returns503 `EMAIL_BOUNCES_NOT_CONFIGURED`. Event occurrence is within7days and at most5min future. Duplicate UUID/body receipts are idempotent; reusing one with other content returns409 `EMAIL_BOUNCE_CONFLICT`. Soft bounces mark a failed delivery; hard bounces/complaints suppress the recipient globally. This is a private adapter protocol, not an unauthenticated vendor webhook or inbound DSN parser.

Metadata stores recipient HMAC, optional owning user relation, delivery state/attempts and timestamps only; no message body/subject/action URL/raw SMTP error. It uses stable HMAC idempotency keys and fenced60s leases across workers. Metadata/receipts expire after90/7days, suppression after13calendar months; retention runs every15min. Existing notification/invite retry jobs remain the durable producers and recheck consent, flags and suppression on delivery. SMTP has two bounded attempts with backoff; failed mail is never replaced with fake acceptance. The interface does not send arbitrary user-controlled mail or expose an admin send endpoint. Sensitive reads use no-store; administration is audited; unsubscribe/bounce routes are rate-limited.

Export is explicitly bumped to `additionalData.schemaVersion:16`,54 groups: add `emailPreferences`, `emailDeliveries`, `emailSuppressions` to the prior51. The emailPreferences items are exactly `{digest:boolean,alerts:boolean,invites:boolean,weeklyRecap:boolean,updatedAt:ISO8601}` (empty before storage); the other two groups contain the requester-linked EmailDelivery/EmailSuppression DTOs above. No recipient hash, idempotency key, lease, receipt, token or another recipient is exported. Account erasure cascades linked email records. Unlinked prospective-recipient suppressions retain only an HMAC until expiry. Full portable and all eight endpoint fixtures are committed before implementation in `backend/src/mocks/data/v10-privacy.json` and `backend/src/mocks/data/v16-email.json`.

Development uses the optional local-only Mailpit Compose file (SMTP1025, UI8025, no relay configured). Verified sources: [Mailpit SMTP](https://mailpit.axllent.org/docs/usage/sending-messages/), [Docker configuration](https://mailpit.axllent.org/docs/install/docker/), [Mailpit MIT licence](https://github.com/axllent/mailpit/blob/develop/LICENSE), [Nodemailer SMTP](https://nodemailer.com/smtp), [Nodemailer MIT-0 licence](https://github.com/nodemailer/nodemailer/blob/master/LICENSE), [RFC8058](https://www.rfc-editor.org/rfc/rfc8058.html). Both software licences allow commercial use with their respective notice requirements; no new content data is collected. Actual relay credentials/domain reputation/DKIM remain owner setup; no account or paid service is provisioned.

## Phase1.5: aggregate-only analytics (specified before implementation)

No existing response shape changes except the explicit export extension below. Add the catalogued `data.analytics` collection flag (37 keys total), evaluated for environment/verified org/user/device as in v12. The complete effective-decision fixtures are extended first. It gates collection; consent administration and historical aggregate inspection remain accessible. No third-party analytics provider, advertising identifier or tracking cookie is introduced.

```ts
AnalyticsReason = null|"CONSENT_REQUIRED"|"FEATURE_DISABLED"|"FLAGS_UNAVAILABLE";
AnalyticsSettings = {
  enabled:boolean; available:boolean; reason:AnalyticsReason; notice:Text3;
  updatedAt:ISO8601; stale:boolean;
};
AnalyticsFeature = "news"|"weather"|"electricity"|"markets"|"currency"|"events"|
  "map"|"baltic"|"signals"|"countries"|"transport"|"calendar"|"digest"|
  "household"|"home"|"settings"|"onboarding";
AnalyticsEvent = {
  kind:"scene.view"|"tap"|"scene.skip"|"qr.scan"|"feature.use";
  feature:AnalyticsFeature; scene:DisplaySceneType|null;
  occurredAt:ISO8601; count:integer[1,100]=1;
};
AnalyticsBatch = {batchId:UUID,consented:true,events:AnalyticsEvent[]};
AnalyticsTotals = {
  sceneViews:nonnegativeInteger; taps:nonnegativeInteger;
  skips:nonnegativeInteger; qrScans:nonnegativeInteger; featureUses:nonnegativeInteger;
};
```

| Method/path                           | Input/authentication                                                                                   | Exact response                                                                                                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET `/me/analytics-settings`          | user session                                                                                           | AnalyticsSettings                                                                                                                                                                                                                                                                   |
| PUT `/me/analytics-settings`          | user session; `{enabled:boolean}`                                                                      | AnalyticsSettings                                                                                                                                                                                                                                                                   |
| GET `/devices/:id/analytics-settings` | that paired device's bearer                                                                            | `AnalyticsSettings & {generation:number}`                                                                                                                                                                                                                                           |
| POST `/analytics/events`              | anonymous or user session; body AnalyticsBatch                                                         | 202 `{accepted:number,ignored:number,duplicate:boolean,available:boolean,reason:AnalyticsReason,...Meta}`                                                                                                                                                                           |
| POST `/devices/:id/analytics/events`  | that paired device's bearer, required `X-Hommik-Generation`; body AnalyticsBatch                       | 202 `{accepted:number,ignored:number,duplicate:boolean,available:boolean,reason:AnalyticsReason,...Meta}`                                                                                                                                                                           |
| GET `/admin/analytics`                | verified admin; `from?:YYYY-MM-DD,to?:YYYY-MM-DD,feature?:AnalyticsFeature,event?:AnalyticsEvent.kind` | `{from:string,to:string,timezone:"Europe/Tallinn",days:({date:string}&AnalyticsTotals)[],features:({feature:AnalyticsFeature}&AnalyticsTotals)[],scenes:({scene:DisplaySceneType}&AnalyticsTotals)[],totals:AnalyticsTotals,storage:"daily_aggregates",retentionMonths:13,...Meta}` |

Account collection defaults off; a paired device inherits its current owner's consent. `enabled` is the stored consent; `available` also requires the effective collection flag. No consent returns reason CONSENT_REQUIRED; disabled/rollout-excluded collection returns FEATURE_DISABLED, and unavailable flag resolution fails closed with FLAGS_UNAVAILABLE/stale:true. Explicit anonymous batches assert `consented:true` from a first-party opt-in and retain no browser identifier. A server cannot apply account preferences to a caller that withholds its session without tracking it. Frontends must stop collection and discard queued observations on opt-out. Settings/history reads do not create usage observations.

Each batch has1–100 entries and a total count≤1000. Event timestamps must be within48h of receipt and at most5min in the future; no raw timestamp is retained. Scene names must be real display scene types and match the feature: electricity-week→electricity, world-event→events, and other existing scenes use their corresponding feature. Non-scene interactions use scene:null. Arbitrary names, IDs, labels, URLs, article symbols, coordinates, keywords or payload properties are rejected. There are no per-person/per-device dimensions, unique-visitor counts or engagement profiles in these tables.

Accepted/ignored count event units (sum of count), not batch entries. Policy/consent blocks return202 with accepted:0, ignored:the sum, available:false and a reason, without writing counters or deduplication records. Accepted batches normalize immediately to day/event/feature/scene counters in Europe/Tallinn. Duplicate retries return accepted:0, ignored:0, duplicate:true. A global random batch UUID is HMAC-indexed with a hash of only the sanitized daily counts; neither source identity nor raw event time is retained in the ledger. Reusing the UUID with different normalized counts returns409 `ANALYTICS_BATCH_CONFLICT`. Ledger entries expire after48h and are pruned by a15min retention job; no raw analytics event table exists. Collection is rate-limited to120 batches/minute per authenticated subject or anonymous network bucket; counters are operational totals, not billable impressions.

Device batches follow the v14 composed-view generation header protocol at UI/agent/server/transaction boundaries. A stale generation returns409 before writing counts, and old responses cannot erase a newer pairing. The agent's analytics-settings read is online-only so revoked consent cannot be resurrected from offline cache. The new agent version is7.2.3; its proxy forwards only the current screen's settings/batches. Existing device recommendation/engagement storage is not repurposed as this analytics feed; only explicit new opt-in submissions are counted.

Admin dates are inclusive, default to the last30 local dates, may not extend into future dates, and span at most400days. Invalid ranges return400 `VALIDATION_ERROR`. Aggregation uses a constant number of grouped database queries. Arrays contain only observed nonzero buckets; a fresh empty database returns empty arrays and real zero totals. Responses cache30s with the existing real-cache stale fallback. Daily counters retain13 calendar months; the `analytics-retention` safe manual/scheduled job prunes counters and expired ledgers. Consent metadata cascades on account deletion; already unlinked aggregate totals cannot be assigned back to a deleted account and remain until aggregate retention.

Export becomes `additionalData.schemaVersion:15` with51 groups, adding exactly `analyticsConsent` to the prior50. Its items are exactly `{enabled:boolean,updatedAt:ISO8601}` for the requester only, or an empty array before a setting was stored. It includes no global counters, ledger keys, other subjects or raw events. All unchanged feedback/diagnostic export policies still apply. The full portable fixture and exact six-endpoint mocks are committed before implementation in `backend/src/mocks/data/v10-privacy.json` and `backend/src/mocks/data/v15-analytics.json`. No external source or licence is added.

## Phase1.4: feedback and reviewed classifier examples (specified before implementation)

The existing v11 `Feedback` DTO/inbox/review endpoints are unchanged. `FeedbackContext` is exactly `{title:string|null,sourceId:string|null,expectedCategory:existingCategory|null,expectedCountry:ISO2|null,expectedPriceCentsKwh:number|null}`. Context/comment are explicitly user-supplied diagnostic text, never evidence for automatic model changes. Existing category aliases remain valid in reports; accepted classifier corrections use the canonical13 news categories. Exact request/response fixtures precede implementation in `backend/src/mocks/data/v14-feedback.json`.

```ts
FeedbackSubmission = {
  requestId:UUID;
  itemType:"article"|"event"|"electricity"|"source"|"weather"|"market"|"transport"|"other";
  itemId:string; // 1..200 characters
  issue:"category"|"location"|"price"|"source"|"other";
  comment:string; // trimmed, 0..2000 characters
  context:FeedbackContext;
};
ClassifierCorrection = {kind:"category",category:CanonicalCategory}
  | {kind:"location",countryIso2:ISO2,location:{name:string,lat:number,lon:number}|null};
ClassifierExampleCore = {
  id:string; feedbackId:string; articleId:string;
  kind:"category"|"location"; category:CanonicalCategory|null;
  countryIso2:ISO2|null; location:{name:string,lat:number,lon:number}|null;
  language:string; contentHash:string; // SHA256(language+NUL+title+NUL+RSS summary)
  createdAt:ISO8601; updatedAt:ISO8601;
};
ClassifierExample = ClassifierExampleCore & {
  title:string; summary:string; current:boolean;
};
```

| Method/path                      | Input/authentication                                                                                         | Exact response                                  |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------ | -------------- |
| POST `/me/feedback`              | user session; body FeedbackSubmission                                                                        | 201 `{feedback:Feedback,...Meta}`               |
| GET `/me/feedback`               | user session; `cursor?:Id,limit?:integer[1,100]=50`                                                          | `{items:Feedback[],nextCursor:string            | null,...Meta}`                                   |
| POST `/devices/:id/feedback`     | that paired device's bearer; required positive integer `X-Hommik-Generation` header; body FeedbackSubmission | 201 `{feedback:Feedback,...Meta}`               |
| PUT `/admin/feedback/:id/label`  | verified admin; `{articleId:Id,correction:ClassifierCorrection}` or `{clear:true}`                           | `{example:ClassifierExample                     | null,...Meta}`                                   |
| GET `/admin/classifier-examples` | verified admin; `feedbackId?:Id,kind?:"category"                                                             | "location",cursor?:Id,limit?:integer[1,100]=50` | `{examples:ClassifierExample[],nextCursor:string | null,...Meta}` |

User history includes the user's own web and owned-device submissions; it never includes another account's reports. It orders by createdAt descending/id descending. Classifier examples order by updatedAt descending/id descending. Unknown cursors return400 `INVALID_CURSOR`; missing feedback returns404 `FEEDBACK_NOT_FOUND`. Device report creation repeats the current owner/generation check inside its write transaction; unpaired/changed-owner devices cannot submit. It records the current owner for export/erasure and does not expose a reporter's account/device identifiers in the response.

For device submissions the UI sends `X-Hommik-Generation` from the state shown when the report was composed. The local agent checks it against its current paired state after reading the body and before forwarding; it then captures that generation for the upstream request. Missing/malformed headers return400 `VALIDATION_ERROR`; a header that differs from the local or credential's current generation returns409 `OWNERSHIP_CHANGED` before storing content. The transaction also fences that captured generation. An old request response cannot clear a newer agent pairing. This prevents delayed requests or stale browser views from a former owner's screen being attributed to a newly paired owner. Direct device API clients/curl must send the current generation from device status. This guard changes no body/response shape and is specified before its implementation.

`requestId` is namespaced to the authenticated user or current device generation. An identical retry returns the original201/report; reuse with another body returns409 `FEEDBACK_IDEMPOTENCY_CONFLICT`. Only an HMAC request key and normalized body hash are retained internally. Each user/device generation is limited to20 submissions/hour; excess returns429 `RATE_LIMITED`. Failed validation/authentication never creates a report.

Known item types must resolve to an existing public database item: article, world-event id, electricity slot start ISO timestamp, source id, city id, market symbol or stop id. `other` permits a bounded diagnostic identifier for unsupported screen items. No URL is fetched. Unknown items return404 `FEEDBACK_ITEM_NOT_FOUND`; a supplied nonexistent context source/country returns400 `FEEDBACK_CONTEXT_INVALID`. Client context never causes the server to reveal article text to a disabled optional feature. An administrator sees context as untrusted text and may correct its interpretation independently.

There is at most one reviewed example per report. Labels require a real article belonging to that article report, or one belonging to the reported world event's story. Unsupported report/item relationships return409 `FEEDBACK_LABEL_UNSUPPORTED`; nonexistent correction country returns400 `FEEDBACK_CONTEXT_INVALID`. A save captures only the article's actual RSS title/summary/language and a hash, never the submitted comment/title as training text. It marks the report reviewed and audit-logs the transaction. Clearing a label is idempotent and preserves the report's reviewed status. All classifier dataset reads/writes additionally obey `data.news`; no provider requests or automatic retraining occur in this item.

`current` is true only while language/title/summary match the captured hash and the article is not globally hidden by curation. Historical snapshots remain visible to authorized reviewers with current:false; later training must exclude them. Every example retains its source article id. It is labelled test data for the later weekly improvement loop, never an automatic deployment. Real mode excludes fixture-origin examples/articles. The classifier list returns no reporter identities or free-text reports. Admin actions use the existing audit policy. No new external data source or permission is introduced.

Privacy export becomes `additionalData.schemaVersion:14` and adds `classifierExamples` to the previous49 kinds, for50 groups present exactly once. Its items are `ClassifierExampleCore` only for reports authored by the requester, including their captured device submissions; RSS title/summary and the admin-only current field are omitted. Feedback/labels expire after13 calendar months. Account erasure deletes its reports/examples; article deletion cascades its examples. Device unpairing removes the physical device association while preserving the original owner's private report until erasure/retention. Digest content remains version10. The full portable fixture is updated before implementation in `backend/src/mocks/data/v10-privacy.json`.

## Phase1.3: source data quality (specified before implementation)

Existing response shapes remain unchanged. The following administrative endpoints require an enabled verified administrator and use the existing audited administration middleware. Source quality is operational evidence, never a credibility score. Exact mock responses precede implementation in `backend/src/mocks/data/v13-quality.json`.

```ts
QualityCode = "silent" | "flood" | "parse-errors" | "duplicates" | "implausible";
QualityMetrics = {
  itemsLastHour:number; itemsLast3Hours:number;
  baselineItemsPerHour:number|null; baselineHours:number;
  parseErrorRate:number|null; duplicateRate:number|null;
  invalidItemRate:number|null; sampleCount:number;
  lastSuccessAt:ISO8601|null; latestItemAt:ISO8601|null;
  latestItemAgeSeconds:number|null;
};
QualitySource = {
  id:string; name:string; kind:"rss"|"api"|"map";
  unit:"articles"|"observations";
  available:boolean; paused:boolean;
  state:"ok"|"warning"|"critical"|"unobserved"|"paused";
  issues:QualityCode[]; metrics:QualityMetrics;
};
QualityAlert = {
  id:string; sourceId:string; code:QualityCode;
  severity:"warning"|"critical"; text:Text3;
  openedAt:ISO8601; lastSeenAt:ISO8601;
  acknowledgedAt:ISO8601|null; resolvedAt:ISO8601|null;
};
QualityPolicy = {
  baselineDays:7; minimumBaselineHours:24; minimumBaselineSamples:12;
  silentHours:3; floodMultiplier:5; floodMinimumItems:20;
  parseErrorThreshold:0.2; duplicateThreshold:0.8;
  sampleRetentionDays:14; alertRetentionDays:90;
  spotEurMwh:{min:-1000,max:10000};
  temperatureC:{min:-100,max:65}; windMs:{min:0,max:150};
};
```

| Method/path                               | Input                                       | Exact response                                                              |
| ----------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------- | -------------- |
| GET `/admin/data-quality`                 | `sourceId?:string,hours?:integer[1,168]=24` | `{sources:QualitySource[],windowHours:number,policy:QualityPolicy,...Meta}` |
| GET `/admin/data-quality/alerts`          | `status?:"open"                             | "resolved"                                                                  | "all"="open",cursor?:Id,limit?:integer[1,100]=50` | `{alerts:QualityAlert[],nextCursor:string | null,...Meta}` |
| POST `/admin/data-quality/alerts/:id/ack` | empty object                                | `{alert:QualityAlert,...Meta}`                                              |

Unknown source filters return an empty list; unknown alert ids return404 `QUALITY_ALERT_NOT_FOUND`. Cursor pagination orders alerts by openedAt descending, id descending; an unknown cursor returns400 `INVALID_CURSOR`. Acknowledgement is idempotent and audit-logged; it does not resolve an ongoing condition. Admin UI polls the durable inbox; this item sends no email, push or external messages. A later healthy check resolves an incident. A recurring condition reopens its source/code incident and clears the old acknowledgement.

RSS items/hour counts genuinely new stored articles. API/map items/hour counts parsed observations, which can include successive snapshots; it is not a count of unique real-world events. Cache hits do not create samples. Parse error rate is the fraction of observed responses with a parse/schema problem, including invalid RSS items; network failures have an unknown parse outcome. Duplicate rate counts duplicates within one RSS response, excluding ordinary repeated items across scheduled fetches. Invalid-item rate divides rejected RSS entries by raw entries. Unknown denominators are null. The metrics' sampleCount/rates use the requested window; the last-hour/three-hour counts and seven-day baseline retain their stated windows. No payload, private cache key, email, credential or user identifier is retained in quality samples.

The baseline is the hourly mean over up to seven days before the last hour, including zero hours after observation began. It requires at least24h of span and12 observed responses. Historical RSS ingestion counts can be reconstructed idempotently from real FeedFetch records; old unknown parse/duplicate outcomes remain null. Flood is a warning at ≥5× the baseline and ≥20 new items/hour; RSS sources with no new article for3h after at least3h of observation receive a silent warning. Dynamic API silence uses the greater of3h and three advertised update intervals; static references and business-day currency are exempt. Intentional feature/configuration blocks are paused, never source incidents. A parse-error warning needs ≥5 known responses and a rate≥0.2; a duplicate warning needs ≥20 known entries and a rate≥0.8.

Implausible prices or weather are quarantined before persistence/cache replacement. Bounds above are conservative operational heuristics, not exchange price-cap claims or forecasts. Negative prices and large spikes inside the bounds remain valid. Weather additionally requires a direction within0–360, nonnegative precipitation, probabilities0–100, matching array lengths and daily min≤max. Rejected observations create a critical incident; existing real cache is served stale or the existing upstream503 is returned, never fixtures. Successful later plausible observations resolve it. Malformed prices/weather never overwrite previously valid data.

The quality job runs every15min and can be requested through the existing safe manual-job API as `data-quality`; it also prunes samples after14days and resolved alerts after90days. Summary reads cache for30s with the existing real-cache stale fallback; background checks do not inherit an administrator's scoped feature rules. Uninstrumented sources remain explicit `unobserved` until a real observation exists. All built-in RSS feeds, core weather/currency/market/transport cache refreshes and map provider calls are instrumented; optional source adapters retain their existing health/configuration entries. On-demand adapters without a scheduled refresh expectation do not generate silence incidents, and deliberately disabled jobs suspend silence checks. No new external source or licence is introduced here. Quality samples and incidents are source-level operational records; account export remains version12/49 groups.

## Phase 1.2: server-side feature evaluation (specified before implementation)

All v11 shapes remain valid except the explicitly versioned export extension below. Three new endpoints use the existing `Meta` envelope and this exact decision object:

```ts
FlagDecision = {
  key: string;
  enabled: boolean;
  available: boolean;
  reason: null | "FEATURE_DISABLED" | "ROLLOUT_EXCLUDED" |
    "CONFIGURATION_REQUIRED" | "LICENSE_REQUIRED" | "UNKNOWN_FEATURE" |
    "FLAGS_UNAVAILABLE" | "ACCOUNT_DISABLED";
  matchedScope: null | "global" | "org" | "user" | "device";
  revision: number | null;
}
```

`enabled` is the effective stored rule/rollout result. `available` additionally requires the existing configuration, licence and enabled-account checks. A missing rule preserves existing enabled behaviour; an unknown key fails closed. Neither endpoint returns scope identifiers, credentials, membership lists or configuration values.

| Method and path                     | Query/authentication                                           | Exact response                                       |
| ----------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| GET `/me/feature-flags`             | user session; no query                                         | `{flags:FlagDecision[],environment:string,...Meta}`  |
| GET `/devices/:id/feature-flags`    | that device's bearer; no query                                 | `{flags:FlagDecision[],environment:string,...Meta}`  |
| GET `/admin/feature-flags/evaluate` | verified admin; `key:string,userId?:Id,deviceId?:Id,orgId?:Id` | `{decision:FlagDecision,environment:string,...Meta}` |

All catalog keys appear once in the user/device lists. Unpaired device discovery uses the anonymous global context, without its former owner's rules. Admin evaluation is audited and accepts the catalog key syntax even when the key is unknown. A nonexistent subject returns404. A device/user mismatch returns400 `FLAG_CONTEXT_MISMATCH`; explicit org context without an active membership and, for a device, its actual organisation assignment returns403 `FLAG_CONTEXT_FORBIDDEN`. A supplied org id never grants membership.

Rules are evaluated for HOMMIK_ENVIRONMENT (or NODE_ENV), matching that environment and `"*"`. Any matching global `enabled:false`, including wildcard, is an unconditional kill switch. Otherwise device > user > verified organisation > global; at each scope the exact environment wins over wildcard. Rollout uses a SHA-256 cohort of environment, key and the authenticated device id, otherwise user id, otherwise verified org id, otherwise the shared anonymous public cohort. It uses no IP, tracking cookie or third-party identifier. A more-specific rule cannot bypass a global kill switch or a missing credential/licence. Organisation storage/membership/assignment is introduced as an internal foundation here; organisation management endpoints remain Phase7.

Rules and verified subject context are cached for at most30seconds. Local CRUD invalidates immediately; other replicas refresh within30seconds. An unavailable database never extends a cached enabled decision beyond that bound. Expired cached disables may continue as `stale:true`; otherwise decisions fail closed with reason `FLAGS_UNAVAILABLE`. The effective-decision endpoints can return that explicit unavailable state; a gated operation returns JSON503 `FEATURE_FLAGS_UNAVAILABLE`. Disabled operations return JSON503 `FEATURE_DISABLED`, with localized et/en messages and no fixture substitution. Configuration/licensing guards and their existing error codes continue to apply independently.

Every optional integration is gated at its service/network boundary, including background jobs and cache reads: forecast; Finnhub, Alpha Vantage and Twelve Data; FIRMS, AIS and OpenSky; ENTSO-E and Fingrid; email and Web Push; smart-home connections; Google/Outlook/ICS calendars. Data/panel and layer keys in the existing catalog additionally gate their own services. Disabling an integration cannot activate an alternative forbidden by the market licence policy. Disabled automatic/manual jobs are recorded as skipped with a code. Open live provider connections recheck global gates within30seconds and close while disabled; re-enablement still requires their original leader/configuration checks. SSE recipient/viewport delivery obeys the current user/device rules, not just the rules when the connection opened. A disabled broadcast/diagnostic feature cannot bypass ownership/consent checks. Account login/logout, erasure/export and feature-flag administration stay accessible independently of optional integrations.

Existing `/layers`, source health and `/admin/data-sources` keep their shapes and report blocked sources as `available:false`, retaining stored observations and real provenance. The source state reason is `FEATURE_DISABLED` when a rule blocks it. No new external provider is introduced by this item. Exact new endpoint mocks precede implementation in `backend/src/mocks/data/v12-flags.json`.

`LayerUnavailableReason` retains exactly `{sourceId:string,code:string,message_et:string,message_en:string,message_ru:string}`; its code enum additionally allows `FEATURE_DISABLED` and `FEATURE_FLAGS_UNAVAILABLE`. A layer-specific policy reason uses sourceId `"feature-flags"` and does not imply a failed external source. Grouped search keeps other result groups when its news group is disabled, returning an empty article group with the existing shape. A flag never authorizes physical actuation. Previously authorized bounded safety shutdowns and result acknowledgments remain possible when smart-home integration is disabled; new ON/temperature/refresh commands are denied.

The internal organisation foundation stores an active/inactive organisation, memberships with role `owner|admin|editor`, an active flag and verification time, and at most one generation-bound organisation assignment per device. A valid organisation context requires the subject's enabled verified account, an active verified membership, an active organisation and a matching current assignment for a device. Unpairing removes its organisation assignment. These records grant no organisation API access by themselves; Phase7 will add separately authorized management operations.

Privacy export becomes `additionalData.schemaVersion:12` and adds exactly two record kinds to the existing47: `organizationMemberships` and `organizationDevices`. Membership export items are exactly `{organizationId:string,name:string,role:"owner"|"admin"|"editor",active:boolean,verifiedAt:ISO8601|null,createdAt:ISO8601}` for the requester only. Device items are exactly `{deviceId:string,organizationId:string,generation:number,assignedAt:ISO8601}` for currently owned devices with a current-generation assignment. Empty groups still appear once. Account erasure deletes its memberships and unpairs its devices/assignments; other members and the organisation survive. No org-scoped flag changes simply because its author erased an account. Digest content remains version10. The full portable example is updated before implementation in `backend/src/mocks/data/v10-privacy.json`.

## Phase 1.1: administrator operations (specified before implementation)

`GET /me/admin-access` requires a user session and returns exactly `{admin:boolean,updatedAt:ISO8601,stale:false}`. This is capability discovery for navigation; every admin operation independently rechecks authorization. An unverified account returns `admin:false`.

Base URL remains `/api/v1`. All earlier response shapes remain valid. Every `/admin/*` operation requires an enabled, email-verified administrator session. Each authenticated administrator request persists an audit attempt before validation/handling, including reads; its final status is recorded without request bodies, query values, credentials or diagnostic contents. An interrupted attempt can retain a null final status. Admin data is never shared in a public response cache. Local database failures return the standard JSON 503 error, not cached account permissions.

New types below are exact JSON objects; unknown input fields are rejected. `Meta = {updatedAt:ISO8601,stale:boolean}`, `Text3 = {et:string,en:string,ru:string}`, `Id` is 1–100 ASCII letters/digits/underscores/hyphens, and `Page` queries accept `cursor?:string` (max 200) and `limit?:integer` (1–100, default 50). List cursors are opaque and bound to the list's ordering; an invalid/expired cursor returns 400 `INVALID_CURSOR`. `Device` and `JobRun` refer to their existing exact definitions. Online means a heartbeat within ten minutes.

```ts
AdminUser = {
  id: string; email: string; displayName: string;
  role: "user" | "admin"; emailVerified: boolean;
  disabledAt: ISO8601 | null; createdAt: ISO8601; deviceCount: number;
}
AdminAudit = {
  id: string; actorId: string | null; method: string; action: string;
  targetType: string | null; targetId: string | null; requestId: string;
  status: number | null; errorCode: string | null;
  createdAt: ISO8601; finishedAt: ISO8601 | null;
}
AdminSource = {
  id: string; name: string; kind: "rss" | "map" | "integration";
  configured: boolean; available: boolean;
  lastAttemptAt: ISO8601 | null; lastSuccessAt: ISO8601 | null;
  lastError: string | null; errorRate24h: number | null;
  errorSamples24h: number; storedItems: number | null;
  items24h: number | null;
  itemUnit: "articles" | "features" | "cacheEntries" | null;
  metricsReason: string | null;
}
AdminJobRequest = {
  id: string; name: string;
  status: "queued" | "running" | "success" | "failed" | "skipped";
  jobRunId: string | null; errorCode: string | null;
  createdAt: ISO8601; startedAt: ISO8601 | null;
  finishedAt: ISO8601 | null;
}
FeatureFlagInput = {
  key: string; environment: string;
  scopeType: "global" | "org" | "user" | "device";
  scopeId: string | null; enabled: boolean; rolloutPercent: number;
}
FeatureFlag = FeatureFlagInput & {
  id: string; revision: number; createdAt: ISO8601; updatedAt: ISO8601;
}
Broadcast = {
  id: string; text: Text3; targetKind: "all" | "selected";
  recipientCount: number; createdAt: ISO8601; expiresAt: ISO8601;
  cancelledAt: ISO8601 | null;
}
DeviceBroadcast = {id:string,text:Text3,createdAt:ISO8601,expiresAt:ISO8601}
StoryCuration = {
  storyId: string; mode: "pin" | "hide"; priority: number;
  createdAt: ISO8601; updatedAt: ISO8601; expiresAt: ISO8601;
}
FeedbackContext = {
  title: string | null; sourceId: string | null;
  expectedCategory: NewsCategory | null; expectedCountry: string | null;
  expectedPriceCentsKwh: number | null;
}
Feedback = {
  id: string; reporterKind: "user" | "device";
  itemType: "article" | "event" | "electricity" | "source" |
            "weather" | "market" | "transport" | "other";
  itemId: string;
  issue: "category" | "location" | "price" | "source" | "other";
  comment: string; context: FeedbackContext;
  status: "open" | "reviewed" | "dismissed";
  createdAt: ISO8601; updatedAt: ISO8601;
}
LogConsent = {
  id: string; deviceId: string; generation: number;
  createdAt: ISO8601; expiresAt: ISO8601;
  usedAt: ISO8601 | null; revokedAt: ISO8601 | null;
}
LogRequest = {
  id: string; deviceId: string; generation: number; consentId: string;
  status: "pending" | "completed" | "unavailable" | "expired";
  reason: string | null; createdAt: ISO8601; expiresAt: ISO8601;
  completedAt: ISO8601 | null;
}
LogRecord = {
  at: ISO8601; level: "info" | "warn" | "error";
  component: "agent" | "backend" | "network" | "display" | "ota";
  event: "agent.started" | "backend.online" | "backend.offline" |
         "display.settings" | "ota.started" | "ota.completed" |
         "ota.failed" | "device.action.started" |
         "device.action.completed" | "device.action.failed" |
         "diagnostics.snapshot";
  code: string | null;
}
```

All counts/generations/revisions are nonnegative integers; HTTP statuses are 100–599. Error rates are observed failures/samples in [0,1], null when no samples exist. Null source metrics mean unobserved, with `metricsReason:"NOT_OBSERVED"`; they are not fabricated zero rates. `expectedCountry` is an uppercase ISO2 code; context title is at most 500 characters, sourceId 100, itemId 200, comment 2000. `LogRecord.code` is a bounded uppercase identifier (`[A-Z0-9_]{1,80}`), never a free-text error, URL, token or calendar title. Logs contain only the agent's bounded operational event ring, not raw journal files or screenshots. Text supplied by users/admins is treated as plain text.

| Method and path                                    | Query/body                                                                                   | Exact success response                                                                                                                                                                           |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET `/admin/devices/:id`                           | none                                                                                         | `{device:Device,owner:{id,email,displayName,disabledAt:ISO8601\|null}\|null,generation:number,diagnostics:{available:boolean,reason:string\|null,latestConsentExpiresAt:ISO8601\|null},...Meta}` |
| GET `/admin/users`                                 | Page + `search?:string` (max 120, normalized email/id search)                                | `{users:AdminUser[],nextCursor:string\|null,...Meta}`                                                                                                                                            |
| PATCH `/admin/users/:id`                           | `{disabled:boolean,reason:"security"\|"abuse"\|"requested"\|"other"}`                        | `{user:AdminUser,...Meta}`                                                                                                                                                                       |
| GET `/admin/data-sources`                          | none                                                                                         | `{sources:AdminSource[],...Meta}`                                                                                                                                                                |
| GET `/admin/job-catalog`                           | none                                                                                         | `{jobs:{name:string,title:Text3,schedule:string\|null,timeZone:string,manualAllowed:boolean,lastRun:JobRun\|null}[],...Meta}`                                                                    |
| POST `/admin/jobs/:name/runs`                      | `{}`                                                                                         | 202 `{request:AdminJobRequest,...Meta}`                                                                                                                                                          |
| GET `/admin/job-requests`                          | Page                                                                                         | `{requests:AdminJobRequest[],nextCursor:string\|null,...Meta}`                                                                                                                                   |
| GET `/admin/audit-log`                             | Page + `actorId?:Id,action?:string` (max 160)                                                | `{items:AdminAudit[],nextCursor:string\|null,...Meta}`                                                                                                                                           |
| GET `/admin/feature-flags/catalog`                 | none                                                                                         | `{keys:{key:string,name_et:string,name_en:string,name_ru:string,prerequisites:string[]}[],environment:string,...Meta}`                                                                           |
| GET `/admin/feature-flags`                         | `environment?:string,scopeType?:"global"\|"org"\|"user"\|"device",scopeId?:Id`               | `{flags:FeatureFlag[],...Meta}`                                                                                                                                                                  |
| POST `/admin/feature-flags`                        | FeatureFlagInput                                                                             | 201 `{flag:FeatureFlag,...Meta}`                                                                                                                                                                 |
| PUT `/admin/feature-flags/:id`                     | FeatureFlagInput                                                                             | `{flag:FeatureFlag,...Meta}`                                                                                                                                                                     |
| DELETE `/admin/feature-flags/:id`                  | none                                                                                         | 204                                                                                                                                                                                              |
| POST `/admin/broadcasts`                           | `{target:{kind:"all"}\|{kind:"selected",deviceIds:Id[]},text:Text3,expiresAt:ISO8601}`       | 201 `{broadcast:Broadcast,...Meta}`                                                                                                                                                              |
| GET `/admin/broadcasts`                            | Page                                                                                         | `{broadcasts:Broadcast[],nextCursor:string\|null,...Meta}`                                                                                                                                       |
| DELETE `/admin/broadcasts/:id`                     | none                                                                                         | 204                                                                                                                                                                                              |
| GET `/devices/:id/broadcasts`                      | device bearer, no query                                                                      | `{broadcasts:DeviceBroadcast[],...Meta}`                                                                                                                                                         |
| GET `/admin/curated-stories`                       | Page                                                                                         | `{items:StoryCuration[],nextCursor:string\|null,...Meta}`                                                                                                                                        |
| PUT `/admin/curated-stories/:storyId`              | `{mode:"pin"\|"hide",priority:number,expiresAt:ISO8601}`                                     | `{curation:StoryCuration,...Meta}`                                                                                                                                                               |
| DELETE `/admin/curated-stories/:storyId`           | none                                                                                         | 204                                                                                                                                                                                              |
| GET `/admin/feedback`                              | Page + `status?:"open"\|"reviewed"\|"dismissed"`                                             | `{items:Feedback[],nextCursor:string\|null,...Meta}`                                                                                                                                             |
| PATCH `/admin/feedback/:id`                        | `{status:"open"\|"reviewed"\|"dismissed"}`                                                   | `{feedback:Feedback,...Meta}`                                                                                                                                                                    |
| GET `/me/devices/:id/log-consents`                 | owner session                                                                                | `{consents:LogConsent[],...Meta}`                                                                                                                                                                |
| POST `/me/devices/:id/log-consents`                | owner session, `{durationMinutes:integer}` (5–20)                                            | 201 `{consent:LogConsent,...Meta}`                                                                                                                                                               |
| DELETE `/me/devices/:id/log-consents/:consentId`   | owner session                                                                                | 204                                                                                                                                                                                              |
| POST `/admin/devices/:id/log-requests`             | `{consentId:Id}`                                                                             | 202 `{request:LogRequest,...Meta}`                                                                                                                                                               |
| GET `/admin/devices/:id/log-requests`              | none                                                                                         | `{requests:LogRequest[],...Meta}`                                                                                                                                                                |
| GET `/admin/devices/:id/log-requests/:requestId`   | none                                                                                         | `{request:LogRequest,records:LogRecord[],...Meta}`                                                                                                                                               |
| GET `/devices/:id/log-requests`                    | device bearer                                                                                | `{requests:LogRequest[],...Meta}`                                                                                                                                                                |
| POST `/devices/:id/log-requests/:requestId/result` | device bearer, `{status:"completed"\|"unavailable",reason:string\|null,records:LogRecord[]}` | `{accepted:true,...Meta}`                                                                                                                                                                        |

Existing `GET /admin/devices` retains `{devices:Device[],nextCursor:string|null,...Meta}` and gains query filters `ownerId?:Id,paired?:"true"|"false",online?:"true"|"false"`; existing limit/cursor remain. Admin views redact `health.currentScene` and `health.lastError` when the actor is not that device's owner. Existing `GET /admin/jobs` retains `{jobs:JobRun[]}` and gains `name?:string,status?:"running"|"success"|"failed"|"skipped"` alongside its existing limit. No password hashes, session tokens or integration secrets appear in these responses.

Disabling a user atomically revokes sessions. Login cannot bypass disable; existing private streams close and owner-derived device private access is denied. Self-disable returns 409 `SELF_DISABLE_FORBIDDEN`; preserving an enabled verified administrator is enforced under a database lock (`LAST_ADMIN_REQUIRED`). Public data remains guest-readable. All local admin mutations and their successful audit result commit together where applicable; pending attempts survive process interruption.

Manual job requests are durable, resume after restart and use existing leases. The catalog explicitly identifies safe ingestion/maintenance jobs; relay, payment, notification delivery and other unsafe manual jobs return 403 `JOB_MANUAL_FORBIDDEN`. A provider failure remains a failed job with a code. Creating a request does not wait for an upstream or pretend that its work has already succeeded.

Feature keys are discovered from the catalog, limited to 81 lowercase letters/digits/dots/hyphens starting with a letter. Environment is `"*"` or a deployment name (1–32 lowercase letters/digits/hyphens, starting with a letter); `HOMMIK_ENVIRONMENT` defaults to NODE_ENV. Global scope requires `scopeId:null`; other scopes require a real target. The key/environment/scope tuple is unique. Rollout is an integer 0–100. Configuration and license prerequisites cannot be overridden. An explicit global `enabled:false` is a kill switch; otherwise device > user > verified org > global, with exact environment before wildcard at each scope and deterministic rollout. Scope evaluation is specified further in Phase 1.2; organisation context requires verified membership and is unavailable until organisation records exist. Unknown keys fail closed. No client-supplied org identifier grants authority.

Broadcast text has 1–1000 characters per language. Selected targets contain 1–500 distinct existing paired device ids; an empty selection never means all. Expiry is in the future and at most 24 hours away. Recipients are bound to their ownership generation. Cancelled, expired, disabled-owner and previous-generation broadcasts are excluded from retrieval and replay. `device.broadcast` SSE payload is `{deviceId:string,generation:number,broadcast:DeviceBroadcast,updatedAt:ISO8601}`; clients deduplicate by broadcast id and expire locally at expiresAt. Delivery may be retried; polling remains authoritative. Cancellation is reflected by polling within 30 seconds. No real fleet broadcast is performed by tests/audit.

Curation priority is an integer 0–100; expiry is in the future and within 30 days. Pins affect `sort=top` while preserving duplicate/source/topic limits; `sort=latest` remains chronological. Hides apply to news, events, briefings, saved projections, country timelines, news map features, short links and device scenes without deleting original articles. Merged story aliases retain curation. Changing curation invalidates materialized rankings/feed revision. Existing Article JSON is unchanged. The feedback inbox contains genuine reports; production is empty before users submit any, while explicit mock mode seeds examples. Submission/labels are added in Phase 1.4.

Log consent is granted only by the actual current account owner, not another household member or an administrator acting in that role. A consent authorizes one request and is bound to the current ownership generation. One active consent per device is allowed (409 `CONSENT_ALREADY_ACTIVE`); revoke it to create a new session. Requests expire after at most five minutes and never outlive consent. Reading completed logs still requires valid, unrevoked consent. Revocation immediately erases records. Ownership change invalidates every consent/request/upload/read. Agent 7.2.0 introduces this protocol; older agents expose `available:false,reason:"AGENT_UPDATE_REQUIRED"`, offline devices `DEVICE_OFFLINE`. No raw files, screenshots, shell commands or hardware controls are requested. Unpaired device polling returns empty lists. Result uploads contain at most 200 records; completed uploads require `reason:null`, unavailable uploads require a bounded uppercase reason code and no records. Identical retries are accepted, conflicting retries return 409. Operational logs contain no private content or credentials.

Device health gains the optional field `agentVersion?:string` (1–80 characters), supplied by the agent independently of the existing renderer `appVersion`. Both the heartbeat input and returned `Device.health` allow it. Diagnostics require `agentVersion >= 7.2.0`; its absence means `AGENT_UPDATE_REQUIRED`, even if the renderer reports a newer app version. Existing agents remain compatible. The log-request and result routes are never cached by the device; consent must be checked online for each request and upload. An `ACCOUNT_DISABLED` response erases private caches without forgetting the physical device credential; status polling can recover after re-enablement.

Privacy export gains `additionalData.schemaVersion:11` and record kinds `adminActions`, `featureFlags`, `broadcasts`, `storyCurations`, `feedback`, `diagnosticConsents`, `diagnosticRequests`, `adminJobRequests`, each present once including empty arrays. Existing kinds/fields remain. Scope is the actor's own administrative actions/authorship, own user flags/current owned device flags, own feedback and consented diagnostics, and own queued job requests; secrets/log contents are excluded unless still within that owner's current consent. Account erasure removes these owned personal rows, anonymizes retained audit actor/target references and deletes diagnostic contents; no other account's records are erased. Audit retention is 13 calendar months; diagnostic content expires with consent, broadcast history after 30 days. Existing retention policies continue.

Mock documents for every operation are in `backend/src/mocks/data/v11-admin.json`; only the explicit mock/test loader may seed them. Real mode never falls back to these documents. New errors and operational labels are provided in et/en. No external data source or paid service is introduced by this admin API.

Erasure clarification: global operational flags, story curation and job metadata retain their effect with a cleared actor reference; deleting an administrator must not accidentally re-enable a disabled integration or unhide a moderated story. Own broadcasts are cancelled/deleted, own feedback/diagnostics and user-scoped flags are deleted, and retained audit actor/user-target references are anonymized. Self-disable is forbidden; `LAST_ADMIN_REQUIRED` takes precedence when the target is the last enabled verified administrator. This restriction does not prevent the existing account-erasure flow.

## Availability amendment, 3 December 2026 (specified before implementation)

Cached article thumbnails at `GET /media/:key.webp` use a lowercase 64-character SHA-256 key and return `image/webp` with public immutable 24-hour caching. An installation or media directory may be hidden. Byte ranges return 206; unsatisfiable ranges return 416 with the standard JSON error (`RANGE_NOT_SATISFIABLE`). Invalid/missing keys return 404 (`MEDIA_NOT_FOUND`); other file-service failures return 503 (`UPSTREAM_UNAVAILABLE`). This route serves public article thumbnails, not household photos. Mock mode uses the same file-cache behavior and errors.

Read requests have an overall 7.9-second data budget (transport uses 2.7 seconds). A stalled aggregate returns JSON 503 UPSTREAM_UNAVAILABLE instead of waiting through many sequential provider retries. SSE is excluded so its 25-second heartbeats and durable replay remain live. Timed-out late results cannot write a second response. Mutating requests retain their transactional acknowledgement semantics.

HTTP cache reads wait at most 2.4 seconds for a refresh before returning the preceding observation with `stale:true`, or JSON 503 without a cache. Scheduled/manual monitored jobs instead await actual refresh completion, with a 60-second cache-load wait budget; their JobRun must not report failure just because the HTTP wait elapsed. Both contexts share the underlying load but have independent wait budgets. Only an actual refresh failure starts the retry cooldown. Individual external attempts remain capped at eight seconds. Jobs do not inherit a requesting client's cancellation/deadline. Response and mock fixture shapes are unchanged; scheduled ingestion remains disabled in mock mode.

`GET /catalog/features` adds `sections:Record<PanelId,Section>` alongside its existing features/samples. A missing or failed sample is an individual error section, not a failed catalog. Real and mock projections use the same schema; no production fixture fallback exists.

Additional aggregate projections retain all legacy fields and add a `sections` map of the same Section envelopes: `/onboarding/preview` uses news/weather/electricity/markets/currency; `/countries/:iso2` uses profile/indicators/exchangeRate/weather/events/layers/trade/travelAdvisory; `/me/digest/today` uses stories/weather/electricity/portfolio/forecast/agenda. Section data is the corresponding legacy projection (for trade/advisory, under estonia; for digest, under content). Missing data has status=error, while a cached projection has status=stale. These are computed from the current permission-filtered response, not stored private replay bodies. Device playlist cache version changes with the digest response extension.

Transport availability: GET `/transport/status`, `/transport/stops`, `/transport/departures`, `/transport/ferries`, `/transport/airport`, `/transport/roads` share a 2.7-second request budget (JSON 503 UPSTREAM_UNAVAILABLE on deadline; cached data retains its timestamp/stale flag). Ferries/airport keep existing shapes; successful empty lists use `reason:"NO_DEPARTURES"` / `"NO_FLIGHTS"`. Roads retains its lists and adds `iceRoadsReason:string|null`, set to `"NO_ACTIVE_ICE_ROADS"` when that successful section is empty, or `"UPSTREAM_UNAVAILABLE"` when the ice-road source failed. Seasonally absent data is a normal empty result.

Device bootstrap clarification: `POST /devices/register` is public (no account cookie/login); response remains `{deviceId:string,deviceToken:string}`. `POST /devices/pairing-code` uses only `Authorization: Bearer <deviceToken>`, returning `{code:string,qrUrl:string,expiresAt:ISO8601}`; `GET /devices/:id/status` and `GET /stream` accept that same token while unpaired. The human owner's `POST /devices/pair {code}` still requires the owner's account session, so possession of a displayed code cannot choose an arbitrary owner. An unpaired display must render the code/QR and poll status or listen for its private `device.paired` event; it must not redirect to account login. Existing v7 mock fixtures cover these unchanged shapes.

Offline map endpoints (identical real/mock static reference data, no account/DB/provider required):

- `GET /map/basemap` → `{id:"natural-earth",format:"pmtiles",url:"/api/v1/map/world.pmtiles",styleUrl:"/api/v1/map/style.json",minZoom:0,maxZoom:5,bounds:[-180,-85,180,85],attribution:"Made with Natural Earth",licenseUrl:"https://www.naturalearthdata.com/about/terms-of-use/",updatedAt:ISO8601,stale:false}`.
- `GET /map/style.json` → MapLibre Style v8 `{version:8,name:"Hommik offline world",sources:{countries:{type:"vector",tiles:["/api/v1/map/tiles/{z}/{x}/{y}.mvt"],minzoom:0,maxzoom:5,attribution:"Made with Natural Earth"}},layers:[{id:"ocean",type:"background",paint:{"background-color":"#dce8ee"}},{id:"land",type:"fill",source:"countries","source-layer":"countries",paint:{"fill-color":"#edf0e7"}},{id:"borders",type:"line",source:"countries","source-layer":"countries",paint:{"line-color":"#9aa99e","line-width":0.6}}]}`. No remote glyph, sprite or tile URL. This is a coarse country basemap, not a street map; higher zoom overzooms level 5.
- `GET /map/world.pmtiles` → `application/vnd.pmtiles` PMTiles v3 archive, supports HEAD and single byte ranges (206 + Content-Range, 416 for unsatisfiable range), ETag and local immutable caching.
- `GET /map/tiles/:z/:x/:y.mvt` → `application/vnd.mapbox-vector-tile`, z=0…5, x/y within the zoom grid; empty ocean tiles return 204. Invalid coordinates return JSON 400.

`GET /layers` retains its existing schema and adds `reason:string|null` per layer. Its eleven static definitions always return even if DB/provider health cannot be read; in that case availability is false with DATABASE_UNAVAILABLE. Natural Earth source seed and licence were verified; its geometry is public domain and commercial reuse is allowed. Attribution is retained voluntarily. PMTiles is a format/library, not an external tile service. Sources: https://www.naturalearthdata.com/about/terms-of-use/ and https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md.

`GET /health` and alias `GET /api/v1/health` always return a JSON health document (200 when the DB responds, 503 when it does not), retaining existing fields and adding `jobs:{name:string,lastSuccessfulAt:ISO8601|null}[]`, `readiness:{ready:boolean,draining:boolean,reason:string,checkedAt:ISO8601|null}`, `forecast:{configured:boolean,available:boolean,lastError:string|null,checkedAt:ISO8601}`, `integrations:{id:string,enabled:boolean,missing:string[]}[]`. Existing `dataSources`, `upstreams` and job history settle independently. `GET /health/ready` aliases `/ready`: 200 `{status:"ready"}` only when the DB and migration checks pass; otherwise 503 `{status:"not-ready",reason:"starting"|"draining"|"database"|"migrations"}`. Health paths need no authentication and never initiate ingestion.

Expected operational failures use `{error:{code:string,message:string}}`, never an empty body: 503 `SERVICE_STARTING`, `DATABASE_UNAVAILABLE`, `MIGRATIONS_PENDING`, `UPSTREAM_UNAVAILABLE`, `DISK_LOW`, or `NOT_CONFIGURED`; 502 `BACKEND_UNREACHABLE` is generated by the development proxy. Missing optional credentials disable their feature. Liveness does not depend on database or provider connectivity; readiness does. These states never authorize serving mock fixtures from a real process.

Health, dashboard sections and offline-map shapes are additive extensions to v10; legacy dashboard preference fields remain. The API listener opens before background work. Requests receive JSON 503 until the database/migrations are ready; static layer metadata and liveness remain readable.

`GET /dashboard` now returns `{layout:PanelId[],city:City,sources:string[],watchlist:string[],sections:{news:Section,weather:Section,electricity:Section,markets:Section,currency:Section,nameday:Section},updatedAt:ISO8601,stale:boolean}`. `Section = {status:"ok"|"stale",data:JSONValue} | {status:"error",error:{code:string,message:string}}`; section data has exactly the corresponding endpoint's response shape. Nameday data is `{date:"YYYY-MM-DD",names:string[]}`. Each section settles independently; the root stale flag is true if any section is not ok. The same section envelope is used by aggregate projections when individual data is missing; existing country/digest per-component availability remains authoritative.

## Part 3: privacy export and retention (specified before implementation)

`GET /me/export` retains all existing fields and adds `additionalData: {schemaVersion:10, records:{kind:ExportKind,items:JSONValue[]}[], excluded:string[]}`. `JSONValue` is a JSON scalar, array or object; dates inside these portable data records are ISO strings. Each kind appears exactly once, including empty arrays. These records are for downloading personal data, not for rendering application panels. The stable kinds and their scopes are:

| ExportKind                                                                               | Records and redaction                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| account                                                                                  | Own account creation, verification and onboarding metadata; no password hash                                                                                                             |
| sessions                                                                                 | Own session creation/expiry; no session identifier or credential                                                                                                                         |
| securityTokens                                                                           | Own token purpose/creation/expiry; no token hash                                                                                                                                         |
| newsFilters, newsRankings, interests, favoriteStops                                      | Own stored filters, ranked snapshots, learned weights and stop IDs                                                                                                                       |
| priceAlerts, articleSaves, alertRules, alertMatches, notificationDeliveries              | Own electricity thresholds, saved-article timestamps, rules/match state and notification delivery status/attempts/timestamps                                                             |
| pushSubscriptions                                                                        | Own subscription ID, endpoint host and creation time; no endpoint capability or push keys                                                                                                |
| digests                                                                                  | Own stored daily content under current market policy; historical shared agenda and its rendered prose are removed, because calendar export below covers owned calendar data              |
| deviceActivity                                                                           | Current owned devices' health, last seen, engagement, shown history, action logs, short links and plan metadata; no credential, previous owner's data or cached private playlist payload |
| integrations, homeActions                                                                | Own integration DTOs/entities and action DTOs; no encrypted/plain credentials, serialized requests or claim tokens                                                                       |
| automationRules, automationPlans, automationActions, automationEnergy, automationRuntime | Own rules, plans, execution and metering/runtime records                                                                                                                                 |
| calendarConnections, calendarSnapshots, calendarMutations, calendarAuthorizations        | Own connection DTOs, stored event snapshots, write results and OAuth provider/expiry metadata; no ICS URLs, OAuth state/PKCE/tokens or another user's private calendar                   |
| parcelBookmarks                                                                          | Own parcel DTOs, including the owner's tracking code, never the encryption envelope                                                                                                      |
| householdMemberships, households, householdInvitations, householdDevices                 | Own memberships, owned household metadata, invitations sent by this account and device links; invitation credentials excluded                                                            |
| sharedLists, sharedItems, householdNotes, householdReminders                             | Content authored by this account; no other member's unrelated private content                                                                                                            |
| householdNotices                                                                         | Notices for reminders authored by this account                                                                                                                                           |
| forecastSettings, forecastNotices                                                        | Own saved forecast preferences and change-notification state                                                                                                                             |
| privateStreamHistory                                                                     | Own private message type/time metadata; replay payloads duplicate the scoped records and are excluded                                                                                    |

`excluded` is the exact machine-readable list `['passwordHashes','authenticationSecrets','otherUsersPrivateCalendars','historicalSharedAgenda','cachedPlaylistPayloads','privateReplayPayloads']`. Existing export fields still include preferences, saved articles, reading history, holdings, electricity alerts, notifications, learned engagement and device settings. No export performs a provider refresh, sends a message or controls hardware. The same account/device authorization applies in mock mode.

`DELETE /me` keeps its password-confirmed 204 contract and household-transfer conflict. It unpairs owned devices and removes all account-owned relations, private streams/ranked snapshots and the per-user playlist revision cache key. Shared lists in another household retain the list with a cleared author relation; this account's shared items, notes and reminders are deleted. Other members' content remains. Deletion does not delete another person's account or shared household. Expired backups remain inaccessible to ordinary serving and age out in 14 days; restoration must reapply intervening erasure requests before reopening access.

Daily retention keeps raw device engagement for 90 days; device action logs and old heartbeat health for at most 14 days (shorter operational expiry is allowed). Pi journald remains volatile and bounded to 32 MiB with a 14-day maximum. Notification/delivery records expire after 90 days. Expired playlist revision and radar tile cache entries are removed; real upstream fallback caches are retained under their existing policies. Superseded/orphaned transit generations older than 24 hours are purged; the active manifest generation is retained even during an upstream outage. Existing scoped 90-day automation, seven-day calendar-snapshot and 30-day job/household-notice retention remains in effect.

Learned interest records without subsequent activity also expire after 90 days. Cookie identity and its language context are both cleared when a device bearer credential is supplied; a cookie cannot widen that device's scope or supply another account's error-message language.

Part 2.11 language clarification: `GET /calendar/today?date=YYYY-MM-DD&language=et|en` retains its existing object and holiday `{date,name,nameEn}` shape. `name` follows the explicit language, otherwise the account language, otherwise Estonian. `nameEn` remains the English reference label. Device day scenes use the owner's language. Monthly-estimate assumptions and backend-generated electricity/aurora/interconnector notification labels also follow the account language; publisher and agency quotations retain their original wording.

## v10: audited backend and device corrections

Anonymous `/news` defaults to et/en editorial sources. An explicit `source=err-ru|postimees-ru|delfi-ru` is an intentional source selection and can return that feed without an account; signed-in source queries retain their intersection with the account's selected sources/languages/mutes. UI language alone does not change those editorial choices.

These cumulative changes are documented before their implementation. v1–v9 paths and response fields retain their documented meanings unless explicitly superseded here. Frontend routes and rendering belong to the frontend owner; backend/device fixes and the remaining UI work are tracked in `backend/V10_NOTES.md` and `FRONTEND-TODO.md`. Each numbered review item is committed separately. Further endpoint additions for Part 2 will be specified here before implementation, after Part 1 passes its audit.

### Part 1.1: one final-price calculation and settings precedence

`GET /electricity?day=today|tomorrow` retains the exact v5/v9 response, including `energySettings`, `monthlyFixedCosts`, `current:FinalSlot|null`, `prices:FinalSlot[]`, `hourlyAverage:FinalSlot[]`, `cheapestWindow:FinalWindow|null`, `updatedAt` and `stale`. Every FinalSlot contains `from,to,spotCentsKwh,finalCentsKwh,breakdown:{energy,sellerMargin,network,renewable,supplySecurity,balancing,excise,vat},networkPeriod,networkBand`, plus the existing explicitly spot-denominated compatibility fields. `finalCentsKwh` always includes all variable fees and VAT. No compatibility field is silently relabeled as a final price.

Settings resolve in this order: a logged-in account's persisted energy settings, an unexpired/unconsumed server-side `hommik_guest` session, then Elektrilevi Võrk 2 / spot / zero seller margin. Arbitrary cookie JSON cannot supply tariffs or settings. Guest reads do not create or renew an onboarding session. An account's settings outrank an attached guest cookie. The same precedence applies to forecast final-price conversion, best-day windows and monthly estimates. Account/device notifications always use the owner's stored settings.

`GET /electricity/window?hours=3&day=today|tomorrow` retains `{from:Timestamp,to:Timestamp,avgPrice:number,avgFinalCentsKwh:number,avgBreakdown:Breakdown,avgPriceEurMwh:number,avgPriceCentsKwh:number,avgPriceCentsKwhWithVat:number}`. The selected window minimizes `avgFinalCentsKwh`; `avgPrice` remains the corresponding spot EUR/MWh average. Onboarding preview electricity, feature-catalog electricity samples, device electricity scenes and electricity notifications use the same dated component/network/VAT calculation. Equal settings and slot timestamps produce identical values and breakdowns. No request-time fallback fabricates a spot or final price.

The v10 fixture document starts with a final-price consistency case for an actual seeded 2026 tariff. Its values are development fixtures only. The existing mock launcher remains the sole production-code path permitted to load fixtures.

### Part 1.2: canonical story identity

Article and event JSON shapes are unchanged by this item. Story identity compares bounded title/lead-summary text using Unicode normalization, conservative EN/ET/RU stemming, shared event concepts and named-entity overlap, within a maximum 48-hour cluster span. Region and editorial category are filters, not separate identities for the same story. A new article that strongly links two groups merges them; shared generic politicians/countries without event evidence are insufficient. The canonical ID reuses the oldest stable existing story where possible. Discarded IDs are stored as aliases, so an old `/events/:id/briefing` link resolves to the surviving event. Duplicate event/map records are removed after membership/outlet history is transferred. A monitored nightly `news-recluster` job runs at 02:00 Europe/Tallinn, in addition to ingestion clustering.

### Part 1.3: scored editorial categories

`Article.category`, `Event.category` and `/news/catalog` category IDs use `economy|tech|science|health|crime|accident|climate|culture|sport|politics|elections|conflict|muu`. Existing English IDs stay stable; the new fallback is explicitly `muu`. Their Estonian labels are respectively Majandus, Tehnoloogia, Teadus, Tervis, Krimi, Õnnetus, Kliima, Kultuur, Sport, Poliitika, Valimised, Konflikt, Muu. `/news?category=` also accepts the Estonian spellings `majandus,tehnoloogia,teadus,tervis,krimi,õnnetus,kliima,kultuur,poliitika,valimised,konflikt`. Legacy `world` means `muu`; it does not mean all foreign news (use `region=world` for that). Source metadata may retain `world` as its broad feed designation.

The article JSON shape otherwise stays unchanged. Classification scores feed-supplied editorial categories and meaningful URL sections above title evidence, then bounded summary evidence, with category-specific negative evidence. Ambiguous or insufficient evidence yields `muu`; a politician's name, a place or a passing word in a summary cannot alone imply an election or armed conflict. Events use the same editorial classifier rather than overriding several concatenated summaries. `/news/catalog` returns all thirteen IDs and translated labels in its existing `{id,name_et,name_en}` objects. Mock news/event/category samples follow these rules; labelled regression fixtures include the three reported mistakes.

### Part 1.4: actor and mentioned countries

Every `Article` adds `primaryCountry:ISO2|null` and `mentionedCountries:{iso2:ISO2,confidence:number}[]`. `countries` remains the full confidence-tag list, ordered primary first; `mentionedCountries` contains its remaining entries, excluding the primary. These fields are persisted and returned wherever articles appear (news, saved/search results, events and device scenes). Existing stored articles are re-tagged with the new matcher version. An unresolvable article returns `primaryCountry:null,countries:[],mentionedCountries:[],location:null`.

A country acting near the start of the headline outranks an object or summary mention. A capital acting as a metonym (for example “Moscow says”) supplies country-level evidence and a country centroid; it does not falsely locate the reported action at a city. Literal place references can still produce city coordinates. Washington as a surname, ambiguous first names, food and bare ambiguous Congo/Korea names do not produce unsupported tags. Event country aggregation gives primary article countries priority over secondary mentions. Explicit mock articles carry the same fields.

### Part 1.5: localized event places

`GET /events` adds optional `language:et|en`, resolved from the query, account language, then `et`. Its exact existing response shape stays unchanged; `events[].location.name` and its nested article location names are resolved through gazetteer identifiers/coordinates without moving their coordinates. `GET /events/:id/briefing?language=et|en` supports the same languages and returns the existing `{eventId,language,mode:"extractive",steps,updatedAt,stale}`; only template/label text is translated, while quoted source text remains verbatim and cited. Country names use seeded Unicode CLDR names; city names use GeoNames language-labelled current/preferred names, falling back to the canonical gazetteer spelling when no translation exists. Country/city translations are stored in the gazetteer. Public shared SSE event records retain their canonical English place spelling; clients refetch localized events by ID. Mock events use these same gazetteer translations.

Translation reference attribution: Unicode CLDR (Unicode License v3) and GeoNames (CC BY 4.0, attribution “GeoNames”). Verified source URLs: `https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-localenames-full/main/ru/territories.json` and `https://download.geonames.org/export/dump/alternateNamesV2.zip`. Translations alter labels only, not event facts or geographic certainty.

### Part 1.6: publication timestamps

Every `Article` adds `publishedAtEstimated:boolean`. Explicit RSS `pubDate`, Atom `published`, Dublin Core `dc:date`, then `updated`/`isoDate` are tried in that order. RFC 822/2822 and ISO 8601 offsets are preserved; dates without an offset use the source's persisted IANA timezone, never the API host timezone. Invalid/missing dates use the article's first-seen timestamp and set `publishedAtEstimated:true`. Subsequent missing dates preserve that first-seen estimate; explicit dates replace an estimate. An already known explicit publication date can move earlier when corrected, but is never replaced by a later fetch/update timestamp. `fetchedAt` and feed health separately track ingestion time. Existing uncertainty is retained honestly; no historical fetch-time value is retroactively presented as a verified upstream date. Mock articles explicitly carry `publishedAtEstimated:false` unless demonstrating an estimate.

### Part 1.7: rare breaking events

`Event.isBreaking` is true only for importance at least 80, at least three newly reporting distinct outlets in the preceding 60 minutes and first publication less than three hours old. Configuration may tighten those first two thresholds, never loosen them. At most two events are breaking globally, chosen by importance, then outlet growth, then newest start and stable ID. A region/language/filter does not reset that cap. Synchronization chooses the complete set before atomically persisting it and emitting breaking/update frames. Archived events age out of breaking status, and re-clustering or re-fetching cannot reset their first-publication time. Shapes are unchanged; mock data follows the same eligibility and cap.

### Part 1.8: bounded news reads and materialized rankings

`GET /news` retains its existing response and cursor formats. Reads never fetch RSS or run clustering. Feed ingestion refreshes data, canonical clusters and materialized rankings. Default, region, category and source combinations are precomputed, along with recently requested personalized combinations; other combinations are materialized from indexed local data on first use and reused. New articles/cluster membership invalidate first-page rankings and old cursors; changing account filters also changes the ranking fingerprint. Cursor pages fetch only their stored IDs and current saved flags, preserving stable ordering and account isolation. `updatedAt` reflects stored feed data; expired/missing feed refresh metadata sets `stale:true`. Empty filtered results remain valid; no stored news with unavailable sources returns 503. Mock mode materializes the same ranking structure from explicit fixtures. No endpoint response is replaced by fixtures in real mode.

### Part 1.9: useful mute suggestions

`GET /news/catalog` keeps `suggestedMutedTopics:{keyword:string,count:number}[]` unchanged. Suggestions must occur in at least three distinct recent headlines, be a known place/company/topic or a multi-word named entity/acronym, and pass ET/EN/RU stopword/generic-word exclusions. Counts measure supporting articles, not repeated words within one article. Suggestions remain optional suppressions; the backend never silently mutes a suggested term. Explicit mock catalog samples use the same extraction and thresholds.

### Part 1.10: real catalog and preview samples

`GET /catalog/features` retains its existing feature list and `sample:JSON|null`. Each sample is selected by its feature's actual cache namespace or database table, independently of unrelated recent cache traffic. The configured city is used for weather. All available features, including the account's own stored digest, have a real-data selector. A genuinely absent/invalid cache remains `null`; real mode excludes fixture-origin caches. The catalog performs no upstream calls. `/onboarding/preview` adds `currency:{base:"EUR",date:string,rates:{code:string,rate:number,changePct:number}[]}|null` to its existing response and uses canonical weather/currency keys; disabled features remain null. Samples are examples, not evidence that a disabled/unconfigured feature has live data. Mock startup supplies explicit cache fixtures for the same selectors.

Preview latency follow-up to Part 1.10: preview news ranks at most the 200 newest cached articles matching the draft's source/language/category filters, returning up to five after ranking and suppressions. This bounded sample is not a full dashboard ranking or a persisted news snapshot; it makes no upstream request and writes no ranking. The full news/device ranking candidate limits remain unchanged. Mock preview uses the same bounded path.

### Part 1.11: precise issuer news

`GET /markets/:symbol/news?limit=` keeps `{symbol,items:Article[],updatedAt,stale}`. A ticker/company variant or verified key-person name must occur in the title or first summary sentence. Later summary mentions cannot qualify an otherwise unrelated story. Short/ambiguous tickers and ordinary meanings of Apple/Amazon/Meta/Visa require explicit issuer/ticker or nearby corporate evidence; generic economics terms and a shared sector never qualify by themselves. Empty matching results return `items:[]`. Account suppressions still apply. Mock fixtures exercise the same matching function.

### Part 1.12: translated market sectors

`GET /markets/:symbol/profile?language=et|en` adds `sectorId:string|null` and `sectorNames:{et:string,en:string,ru:string}|null`; its existing `sector:string|null` is the selected translation. All other fields retain their meanings. `GET /markets/heatmap?universe=baltic|us|eu&language=et|en` keeps its envelope and symbol shapes; each sector group becomes `{sector:string,sectorId:string,sectorNames:{et,en,ru},symbols:[existing symbol objects]}`. Language resolves query → account → `et`. Stable sector IDs include `financials,technology,industrials,utilities,consumer-staples,consumer-discretionary,communication-services,health-care,energy,materials,real-estate,other`. Unknown non-null industries use `other` translated as Muu/Other/Другое; null profile sectors stay null. Canonical provider data remains cached once, so changing language does not fetch again. Mock responses expose the same names/IDs.

### Part 1.13: licensed market-provider policy

Market response shapes stay unchanged from Part 1.12. `MARKET_DATA_PROVIDER=legacy|twelvedata` selects the adapter. `MARKET_DATA_COMMERCIAL=true` requires the Twelve Data adapter and disables all legacy Yahoo/Finnhub-free/Alpha-Vantage-free/Nasdaq-web/CoinGecko paths, including cached fallback data, live WebSocket trades, legacy price-history tables, screener fundamentals, device/preview samples and commodity panels. A provider failure may use only that same approved provider's bounded cached data, with `stale:true`; otherwise the existing unavailable response/error applies. Polling approved data emits `price.tick` with `live:false`.

Twelve Data configuration requires `TWELVE_DATA_KEY`; commercial mode additionally requires `TWELVE_DATA_EXTERNAL_DISPLAY_APPROVED=true` and an explicit comma-separated `TWELVE_DATA_LICENSED_SYMBOLS` allowlist covering the operator's written external-display/redistribution and exchange approvals. A paid individual key or a generic business tier alone is not treated as permission. `TWELVE_DATA_RETENTION_DAYS` bounds fallback retention (default one day; configure only within the agreement). Expired approved-provider caches/candles are purged at startup and every five minutes. Cache keys isolate provider, credentials and entitlement configuration, so switching modes cannot expose legacy cached values. Missing permission/key/symbol entitlement returns a 503 unavailable error without contacting a restricted provider. The application does not purchase or activate a license.

Official references verified 2026-12-01: [Twelve Data terms, updated 2026-11-28](https://twelvedata.com/terms), [commercial usage](https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage), [external-display business plans](https://twelvedata.com/pricing-business), and [API documentation](https://twelvedata.com/docs). External display/redistribution and non-US exchange rights require the relevant add-on or written agreement. Attribution: “Data provided by Twelve Data” with a link to `https://twelvedata.com/`, plus any exchange-specific credit in the agreement. Public demo API responses may verify adapter formats and supply isolated test fixtures only; they are never loaded as production market data. `DATA-SOURCES.md` records app-wide source licenses, attribution and commercial-use status, including unresolved rights.

Market-price notification `data` is `{symbol,price,currency,observedAt,provider,marketDataPolicy}`; `marketDataPolicy` is an opaque backend provenance marker, not a credential or display label. Commercial reads/replay of an incompatible or out-of-retention market notification retain its envelope but replace title/body with unavailable wording and `data` with `{symbol,unavailable:true,reason:"MARKET_DISPLAY_LICENSE_REQUIRED"}`. Electricity notifications are unaffected. Previously stored digests without the current policy return a null portfolio change with `portfolio` in their unavailable list. Old cached article envelopes are upgraded on replay/read to the documented v10 metadata, marking unknown publication certainty as estimated; source text is preserved.

Regression fixtures include captured RSS titles for the Fort Hood/Nidal Hasan stay of execution, Duterte ICC trial, and Israel/Lebanon crimes-against-humanity reports, plus bridge, unrelated-event and time-boundary negatives. Fixture headlines are test data and never replace real upstream data.

### Part 2.1: complete display updates and engagement

Existing registration/pairing/status/settings/feed/heartbeat/fleet/OTA/short-link paths retain their documented shapes. `POST /devices/:id/events` retains `{events:{id,type,sceneId,articleId?,durationMs?,occurredAt}[]}` → 202 `{accepted:number,duplicates:number}` and adds `type:'show-more'|'qr.shown'` to `scene.shown|tap|qr.scanned|show-less|swipe-away`. QR display is recorded without implying a scan or changing interests. Explicit show-more contributes +2, tap +1, verified first QR scan +3, show-less −4 and a swipe within two seconds −0.5; weights retain the existing bounds and fourteen-day half-life. Duplicate event IDs never apply learning twice.

`GET /stream` adds device-scoped `device.feed.updated` with exact data `{deviceId:string,generation:number,reason:'news'|'electricity'|'forecast'|'preferences'|'engagement',updatedAt:Timestamp}`. It uses the same durable IDs/replay and device/generation isolation as `device.settings`; accounts and other displays cannot read it. News ingestion/re-clustering, changed official electricity prices and changed forecast snapshots invalidate the global playlist revision. Saved preferences and learning changes invalidate only the owner's revision. Notifications are sent to paired displays seen within 24 hours; any later feed request still observes the new revision. Cached and in-flight old-revision plans cannot become the next reusable plan.

The Pi agent refreshes its feed cache on that message without discarding the last usable offline feed or owner lease; concurrent refreshes coalesce, and a response overtaken by a feed signal returns 409 `{error:{code:'FEED_CHANGED',message:string}}` instead of replacing the newer cache. The existing display frontend must refetch its playlist on the forwarded event. The public feed shape stays unchanged.

Six-hour repeat history follows canonical story merges and newly clustered article IDs, retaining the most recent shown state per display/generation. Existing explicitly marked major-update exceptions remain as documented in v7. A calendar/day scene is controlled by its display scene setting independently of whether the news panel is enabled. All source and device data still uses the shared real services and permissions; no hardware acceptance or production deployment is implied by local agent tests. Explicit v10 device fixtures cover both new engagement values and the new SSE payload.

Pairing/unpairing preserves registered physical `screenSize` while resetting the previous owner's orientation/rotation, scene and brightness choices to the portrait defaults. Physical screen dimensions are device metadata, not a previous owner's preference. Ownership generation and private-cache invalidation remain unchanged.

### Part 2.2: map availability and truthful viewport metadata

All eleven existing global map layers, historical filters, presets, chokepoints, histogram and Baltic endpoints retain their paths and geometry/data meanings. `GET /layers` adds `name_ru:string` and `unavailableReasons:LayerUnavailableReason[]` to every layer. `GET /layers/:id` adds that same required `unavailableReasons` array to its FeatureCollection envelope, including collections in position SSE frames and embedded country-layer collections. Exact reason shape: `{sourceId:string,code:'KEY_NOT_CONFIGURED'|'LICENSE_REQUIRED'|'NOT_FETCHED'|'UPSTREAM_FAILED'|'SOURCE_NOT_SELECTED',message_et:string,message_en:string,message_ru:string}`. Reasons describe each unavailable contributing source; an available fallback can therefore coexist with a nonempty reasons array. Source error bodies, keys and stack traces are never copied into these messages. Mock collections have an explicit array too.

Missing FIRMS/AIS credentials and missing OpenSky operational permission return available:false with a translated reason, preserving readable cached/history observations. Source health remains available separately through `/health`. No credentialed live-data verification is claimed when credentials/permissions are absent. Existing source attributions and the app-wide `DATA-SOURCES.md` license inventory continue to apply.

Viewport rendering preserves storage truncation and the larger pre-render record count instead of making a partial storage result look complete after grid aggregation. Traffic in memory aggregates the entire matching current snapshot; large stored/history queries have the existing 25,000-record safety ceiling. With storage truncation, `total` is a lower bound and grid counts cover the loaded subset; `truncated:true` explicitly discloses that condition. High zoom still caps output at 5,000 features. No Baltic-only geometry restriction is introduced. `/kaart` itself is a frontend route and remains the frontend owner's responsibility.

Source verification on 2026-12-01: all thirteen map/Baltic API/documentation probes in `backend/verification/maps-sources-v10.json` returned HTTP 200, including the global OpenSky payload. The broader 49-check `upstreams-v10.json` also records current country/signal sources and GDELT exports. FIRMS/AIS authenticated feeds are unverified without keys; the automated OpenSky terms-page request received 403 while the official terms were readable through the browser; this is not evidence that the data API is dead or that operational permission has been granted. Polymarket timed out in the broader probe; the existing configured Manifold alternative remains separate and explicitly credited. The app-wide license/attribution inventory remains `DATA-SOURCES.md`.

### Part 2.3: localized country pages and timelines

`GET /countries/:iso2?language=et|en` retains its existing sections and adds root `name:string`, `name_ru:string` and `language:'et'|'en'|'ru'`, keeping `name_et`/`name_en`. Explicit language overrides account language, then defaults to Estonian. `profile.capital`, `profile.languages[]`, `profile.currencies[].name` and `indicators.items[].name` use the selected language. Capital/country names come from the seeded gazetteer; language/currency labels use Unicode CLDR through Node Intl and retain a canonical source spelling when no translation exists. Source quotations, numerical observations, stable indicator/currency IDs and source URLs remain unchanged.

The country `weather` object retains all fields and adds `description_ru:string|null` and `description:string|null`; `capital` is localized, and `description` selects the requested language from the observed WMO code. Null observations stay null. Country `events[].location` and nested article locations follow the same language. All other fields retain their v4/v10 meanings, including layer availability reasons.

`GET /countries/:iso2/timeline?from=&to=&limit=&language=et|en` adds root `language` and localizes event/article location labels in its existing `{iso2,from,to,events,news,truncated,available,updatedAt,stale}` envelope. Dates, source headlines and summaries remain verbatim. Underlying country/reference/indicator/advisory data cache for 24 hours independently of language; capital weather retains its 15-minute refresh and live events/layers retain their own update cadence. Switching languages does not refetch upstream data. Existing explicit mock country observations use these same presentation functions, with separate v10 localized-name fixtures.

The existing free country-reference replacement for deprecated REST Countries remains mledoze/GeoNames/Natural Earth plus World Bank population/indicators, with the attributions documented in v4 and `DATA-SOURCES.md`. Source endpoints were reverified in `upstreams-v10.json`. MFA `travelAdvisory.exists` indicates the presence of its official country-information page, not a confirmed active danger warning or an invented risk score.

Country event selection applies its country predicate before ranking/limits. Timelines similarly filter country/time in the database before fetching one extra matching record to determine truncation; unrelated high-volume countries cannot exhaust a global candidate cap. Matching retains all mentioned-country tags, not only the primary country. SQLite and PostgreSQL use equivalent bound JSON predicates.

### Part 2.4: signal validation

Existing `/signals/central-banks`, `/signals/commodities`, `/signals/macro?region=ee|eu` and `/signals/predictions` shapes remain unchanged. Prediction parsers skip malformed individual rows, closed/inactive or non-binary markets, invalid probabilities and out-of-range seven-day changes; an invalid JSON string in one market cannot discard valid markets. `change7d` is an absolute probability difference in [-1,1], not percent. Neither provider emits trading links. Manifold is an explicitly attributed informational alternative when selected or when Polymarket has no usable data; its odds must not be labelled Polymarket. No licensed commercial commodity feed is configured, so commercial mode keeps commodity values unavailable. Missing official meeting dates remain null.

### Part 2.5: forecast and automation verification

Existing v9 forecast and v8 smart-home contracts remain unchanged, including their explicit mock fixtures. Forecast reservations are tentative; only a fresh official current slot can authorize automatic ON. All planning costs use shared final tariffs, while measured savings exclude forecast counterfactuals. A missing integration encryption key or provider credential is an unavailable capability, not a fixture fallback. This verification does not deploy a new model or authorize physical relay commands. Public accuracy remains the active deployed model's measured report, including baseline fallback and interval undercoverage.

### Part 2.6: notification channels and unread state

`GET/POST/PUT/DELETE /me/alert-rules` and the existing item paths retain their shapes and add `type:'electricity'` with exact `params:{direction:'above'|'below',threshold:number}` (final VAT-inclusive c/kWh, range -1000..1000000). The older `type:'price',params:{kind:'electricity',direction,threshold}` remains supported. All six rule kinds evaluate every five minutes independently of whether map ingestion is enabled.

`GET/PUT /me/preferences` and onboarding preference documents add `notifications.emailEnabled:boolean` (default false). It opts into email for alert notifications, independently of digest email scheduling; email also requires a verified address and configured SMTP. In-app messages remain immediate during quiet hours. Push is suppressed during quiet hours. Email is durably queued, delayed until quiet hours end in the user's timezone, retried with bounded backoff and cancelled if read, disabled or no longer permitted before delivery. No outbound delivery occurs in mock mode. SMTP retries use a stable Message-ID; transport ambiguity can still cause duplicate email. Delivery records cascade on account/notification deletion.

`GET /me/notifications` adds `unreadCount:integer>=0`, counting all unread messages, independently of its latest-100 list. Both existing mark-read paths update this count. `/stream` adds account-private `notification.unread` with exact `{unreadCount:integer>=0,updatedAt:Timestamp,stale:false}` after creation/read/unread changes. A fresh snapshot is sent after reconnect replay (without an event id), so expired/read history cannot leave the count stale. Anonymous users and device tokens receive no account inbox count. Existing `alert.triggered` remains unchanged.

### Part 2.7: daily-life data

Recorded before implementation. New JSON endpoints use the exact common `PublicDataMeta={available:boolean,updatedAt:Timestamp,stale:boolean,source:string,sourceUrl:string,attribution:string,reason:string|null}`. No results with `available:false` means no verified observation, never zero activity. Every source has timeout/retry, real-cache fallback and a `/health` entry. Explicit fixture observations are mock-only.

- `GET /transport/status` → `{feed:{id:'national-gtfs',importedAt:Timestamp|null,coverageFrom:Timestamp|null,coverageTo:Timestamp|null,stopCount:integer,departureCount:integer},...PublicDataMeta}`. Six-hour imports materialize a rolling three-day national schedule plus the previous service day for trips after midnight. A generation becomes visible only after a complete import. Feed calendars and exceptions determine actual service dates; GTFS times above 24:00 retain their service day. Source agencies' timezones determine instants, including DST. Failed imports retain the previous generation and report stale. Missing coverage is unavailable.
- Existing `GET /transport/stops?q=` keeps `{stops:CityLikeStop[],updatedAt,stale}`, with each stop exactly `{id,name,lat,lon,code:string|null}`. National IDs are `gtfs:<feed-stop-id>`; existing numeric Tallinn IDs remain valid. Search/favourites span Estonia. Existing `/transport/departures?stopId=` keeps its response shape, now accepts national IDs and returns stored static departures (`realtime:false`) for them. Tallinn IDs retain SIRI live data and cached fallback. Static `expectedAt` equals `scheduledAt`, with zero reported delay; that is a timetable, not live verification. `/me/stops` retains its existing ownership/shape.
- `GET /transport/ferries?date=YYYY-MM-DD&q=` → `{date,timezone:'Europe/Tallinn',routes:{id,name}[],departures:{id,routeId,route,from,to,scheduledAt,realtime:false}[],capacityAvailable:false,...PublicDataMeta}`. National GTFS ferry schedules, including island routes; optional port/route substring q (max100), date defaults today and must be within imported coverage. At most 500 upcoming sailings, ordered by time. No invented vessel capacity, cancellations or ticket availability.
- `GET /transport/airport?direction=departures|arrivals&date=YYYY-MM-DD` → `{airport:'TLL',direction,date,flights:{id,number,airline:string|null,destination:string,scheduledAt:Timestamp,estimatedAt:Timestamp|null,status:string|null}[],...PublicDataMeta}`. Direction defaults departures, date today. Only dates advertised on the official board are available. Original status text is retained. Cache 60s; unknown actual/estimated fields remain null.
- `GET /transport/roads` → `{weather:{id,name,lat,lon,airTempC:number|null,roadTempC:number|null,surface:string|null,observedAt:Timestamp|null}[],warnings:{id,title,description,lat:number|null,lon:number|null,updatedAt:Timestamp|null}[],iceRoads:{id,description,open:boolean|null,maxWeightTonnes:number|null,updatedAt:Timestamp|null}[],...PublicDataMeta}`. Independent official Tark Tee station, emergency and ice-road observations; cache five minutes. Partial failures set stale and identify unavailable sections in reason; an empty successfully read warning list remains available. Do not infer safety from a zero warning count, or current opening from a historical description.
- `GET /weather/radar` → `{frames:{time:Timestamp,kind:'observed',tileUrl:string}[],bounds:[-180,-85,180,85],maxZoom:7,forecastAvailable:false,...PublicDataMeta}`. RainViewer past two hours only. Same-origin `GET /weather/radar/tiles/:time/:z/:x/:y.png` is a PNG binary exception: time is an advertised frame's Unix seconds; integer z0..7 and x/y within the zoom tile grid. Unknown frames404, invalid coordinates400, upstream failure503. Tile cache and an upstream budget below 100 requests/IP/minute prevent fan-out; no arbitrary image URL accepted. Personal/educational use only with RainViewer attribution.
- `GET /weather/nowcast?lat=&lon=` → `{location:{lat,lon},method:'model',resolutionMinutes:15,slots:{time:Timestamp,precipMm:number|null}[],rainStartsAt:Timestamp|null,rainStartsInMinutes:number|null,...PublicDataMeta}`. Coordinates together or account/Tallinn location; Open-Meteo's next two hours in eight complete 15-minute slots, threshold0.1mm. It is a precipitation model forecast, not extrapolated radar motion or a guarantee. Five-minute coordinate-rounded cache.
- `GET /weather/nature?city=tallinn` → `{city:City,air:{pm25:number|null,pm10:number|null,europeanAqi:number|null,alderPollen:number|null,birchPollen:number|null,grassPollen:number|null,...PublicDataMeta},aurora:{current:{time:Timestamp,kp:number}|null,forecast:{time:Timestamp,kp:number,kind:'observed'|'estimated'|'predicted'}[],...PublicDataMeta},updatedAt,stale}`. Open-Meteo/CAMS air/pollen (15min) and NOAA planetary Kp (15min); a Kp index alone does not predict visible aurora at a person's location. `/me/alert-rules` adds `type:'aurora',params:{thresholdKp:number0..9}`; it evaluates only a recent observed Kp and sends at most one rising-threshold notice per observation, through the same quiet/email/push/inbox channels. Severity is round(Kp/9\*100); minSeverity still applies.
- `GET /calendar/holidays?year=YYYY&language=et|en` → `{year,holidays:{date:Date,name:string,name_et:string,name_en:string,name_ru:string}[],sourceUrl:string,updatedAt,stale:false}`. Year1900..2200 defaults current Tallinn year; official Estonian public holidays, including computus-based dates. Existing `/calendar/today` keeps days-until semantics.

Verified 2026-12-01: national unified ZIP is valid ZIP64, with 18,299 stops/2,384 routes/25 merged feeds; obsolete peatus.ee/gtfs URLs return HTML and are replaced by `https://eu-gtfs.remix.com/estonia_unified_gtfs.zip`. Attribute the ministry/Peatus and originating agencies; open-data reuse conditions remain linked in DATA-SOURCES.md. Tallinn Airport's public WordPress flights endpoint and Tark Tee's public ArcGIS-compatible feeds return live records without paid keys; their public availability does not itself grant commercial redistribution (status unclear). RainViewer removed future radar on 2026-01-01 and limits personal/educational API use to max zoom7/100 requests per IP/minute; Open-Meteo model precipitation supplies the separate two-hour forecast. Open-Meteo/CAMS require CC BY4.0 attribution and a paid API plan for commercial hosted access. NOAA-produced Kp data is public domain with source credit/no endorsement; third-party material is excluded. Official holiday source: `https://www.riigiteataja.ee/akt/P%C3%9CTS`. Current probe evidence and source gaps are retained in backend/verification.

### Part 2.8: household verification

Existing calendar OAuth/ICS, account/device agenda, household/invite/role/list/note/reminder and parcel-bookmark contracts remain unchanged, including their explicit v8 mock fixtures. Calendars and parcel codes stay encrypted and private by default; sharing/display access is opt-in. Parcel APIs expose manual bookmarks and official carrier links with `automaticTracking:false,reason:'NO_VERIFIED_FREE_API'`. No verified free authorized Omniva/DPD/SmartPosti status API has been established; the backend must not scrape credentialed tracking pages, invent statuses or describe manual bookmarks as automatic tracking. OAuth interoperability requires actual configured provider credentials and the user's consent; local test responses do not establish that consent.

### Part 2.9: personalized morning digest

`GET /me/digest/today` keeps `{date,content,createdAt,updatedAt,stale}`. Exact content becomes `{schemaVersion:10,language:'et'|'en'|'ru',text:string,stories:Story[],weather:Weather|null,electricity:CheapestWindow|null,forecast:ForecastSummary|null,agenda:Agenda|null,portfolioChangeEur:number|null,unavailable:string[]}`. Story/Weather/CheapestWindow retain their existing fields; ForecastSummary and Agenda are exactly the existing forecast-summary and account-agenda schemas. Text is composed from templates, source headlines and actual returned numbers; absent sections are omitted, never invented. It is suitable for plaintext email or narration.

One record per user/local date stores the generated sections. Top five story clusters are ordered by distinct-outlet count then recency and respect source/language/category/region and show-less filters. `outletCount` counts all active reporting outlets in the cluster; returned articles/lead/title use permitted articles only. A selected single outlet can therefore still supply a digest story covered more widely elsewhere. Fewer matching multi-outlet clusters produce fewer than five stories. Current filters and calendar permissions are reapplied when reading a stored digest; source text remains verbatim. Agenda is refreshed through the same bounded calendar caches so revoked sharing cannot survive in stored text. Legacy current-day digests are upgraded once. `updatedAt` is the projection time; nested sources retain their actual observation dates.

The existing device `digest` scene uses the same content schema with a device-specific agenda projection from currently permitted display calendars, never the owner's full account agenda. Narration text is regenerated after that projection. Calendar/household changes invalidate playlist revisions and add `reason:'calendar'|'household'` to `device.feed.updated`. The Pi agent treats feed caches as private context: a household reset or agenda change removes the cached feed, rejects in-flight old-context responses and refreshes the playlist. The frontend must also discard its in-memory private scene immediately on reset.

Chosen-time jobs create one digest notification per day, with a same-day two-hour catch-up window. Email digest delivery uses the durable notification email queue and its separate digest opt-in (not general alert email). Quiet hours defer delivery, retries are bounded, and current account permissions/filters are rechecked before building the email text. SMTP subjects use the date of the projected digest, including when a deferred message is sent after midnight. Missing SMTP/verification never produces a fake sent state. Digest email continues to have its own preference channel.

### Part 2.10: grouped full-text and typo-tolerant search

`GET /search?q=&from=&to=&source=&limit=20&language=et|en` retains legacy `items:Article[]` and `total:number` as aliases of its article group, plus `updatedAt,stale`. Adds `query:string,language:'et'|'en'|'ru',groups:{articles:SearchGroup<Article>,stocks:SearchGroup<SearchInstrument>,countries:SearchGroup<SearchCountry>,stops:SearchGroup<SearchStop>}`. Exact `SearchGroup<T>={items:T[],total:integer>=0,totalExact:boolean,match:'exact'|'fuzzy'|'none'}`; `SearchInstrument={symbol,name,exchange,currency,kind:string}`, `SearchCountry={iso2,name,name_et,name_en,name_ru,capital:string|null,lat,lon}`, `SearchStop={id,name,lat,lon,code:string|null}`. No prices or private account data are added. Language precedence is query, account, Estonian; labels retain Estonian characters and source article text.

q trims to 1..200 characters. limit1..100 applies separately to each group. from/to are inclusive Tallinn calendar dates for articles; source is an exact source ID and does not filter other groups. SQLite FTS5 and PostgreSQL tsvector search title/summary; if no exact article match exists, an indexed trigram candidate query and common Unicode-aware word scorer supply typo suggestions. At most 300 article candidates are scored; if the candidate set is capped, total is a lower bound and totalExact:false. Exact totals remain exact. The bounded metadata catalogs use the same normalization/scorer, with substring/prefix matches ahead of typo suggestions. Stock search uses stored issuer metadata and never makes a quote call. Stops include stored national/town stops; search never triggers a bulk GTFS import. Database triggers keep article trigram indexes current after inserts, edits and deletes. PostgreSQL migration enables its trusted pg_trgm extension (database CREATE privilege required); the SQLite migration uses the bundled FTS5 trigram tokenizer.

### Part 2.11: Russian backend language support

Preference `language` and `display.language`, onboarding documents and RSS-source language enums now accept `ru` alongside et/en. Editorial source/language selections remain independent of UI language. New verified feeds: `err-ru` (`https://rus.err.ee/rss`), `postimees-ru` (`https://rus.postimees.ee/rss`) and `delfi-ru` (`https://api.delfi.ee/content-api-feed-exporter/v1/xml?channel[]=077cea2d-2055-11ec-9724-0242c0a88502`). The obsolete rus.delfi.ee RSS paths return404; its official public channel configuration identifies the working free exporter UUID. Their originating outlets retain copyright; links/source credit and existing RSS excerpt limits apply. Language variants count as the same distinct outlet as their parent when ranking, clustering and scoring events. Default editorial languages stay et/en until the user selects Russian news.

`GET /catalog/i18n?language=et|en` → exact `{language:'et'|'en'|'ru',messages:{[key:string]:string},updatedAt:Timestamp,stale:false}`. This is the backend's complete stable-key catalog of owned presentation/status/error/category/fee/automation labels; source quotations, brand/operator/package names and user content are preserved. Query language overrides account language, then Accept-Language, then Estonian. Error envelopes and codes/statuses stay unchanged; backend-owned error messages use the resolved language, including validation, authentication and rate-limit errors. Unknown error codes use a translated status-level fallback instead of leaking an untranslated provider exception.

Existing catalog additions are required strings: `/catalog/features` features add `name_ru,description_ru`; `/catalog/news` categories add `name_ru`; `/catalog/markets/presets` and map presets in `/presets` and `/catalog/map` add `name_ru`; `/catalog/energy` operators add `billHint_ru`. Existing layer unavailability messages and layer names already include Russian. Commodity/macro items add `name_ru`. `/signals/central-banks?language=et|en` retains its shape while localizing bank/rate labels. Energy component/package IDs, time rules, statuses, units and source attributions remain stable; translated UI labels for them are supplied by i18n keys.

`GET /weather?city=&language=et|en` and `/weather/compare?cities=&language=` keep their shapes, selecting WMO descriptions and city labels by explicit/account/default language. Agency warnings remain verbatim in an actually supplied source language. `GET /cities?language=` and `/cities/nearest?lat=&lon=&language=` retain their shapes with localized city names. Saved preference/dashboard city labels follow the account language without changing stored coordinates/IDs. Existing country/event/briefing/search/forecast/digest et/en language behavior remains supported. Public holiday translations continue through `/calendar/holidays`; proper name-day names remain unchanged.

Geotag version3 adds seeded Russian country/city aliases, country/city case forms, common demonyms and Russian subject/capital-metonym/ambiguous-person rules. New ingestion and an explicit backfill use the same version; English/Estonian rules remain regression-tested. Source headlines/summaries are never machine-translated or replaced with synthetic stories.

## v9: Estonian electricity forecasts

Recorded before v9 fixtures and implementation. Existing v8 paths remain valid. All new public JSON responses include `updatedAt:Timestamp` and `stale:boolean`, and use the existing error envelope/status rules. Forecasts are estimates, never market publications. Prices and uncertainty are spot EUR/MWh excluding VAT unless a field explicitly says final cents/kWh. No forecast fixture or synthetic training observation is served in real mode.

```ts
type ForecastSlot = {
  from: Timestamp;
  to: Timestamp;
  p10: number;
  p50: number;
  p90: number;
  finalCentsKwhP50: number;
  confidence: "high" | "medium" | "low";
  source: "official" | "forecast";
  modelVersion: string | null;
};
type ForecastData = {
  area: "ee";
  unit: "EUR/MWh";
  timezone: "Europe/Tallinn";
  resolutionMinutes: 15 | 60 | null;
  modelVersion: string | null;
  engine: "lightgbm" | "baseline" | "mixed" | "unavailable";
  generatedAt: Timestamp | null;
  available: boolean;
  slots: ForecastSlot[];
  missingDates: Date[];
  warnings: string[];
  updatedAt: Timestamp;
  stale: boolean;
};
type ForecastMetric = {
  horizon: number; // D+1 .. D+7, 1..7
  samples: number;
  days: number;
  mae: number | null;
  rmse: number | null;
  coverageP10P90: number | null; // fraction, not percent
  cheapest3hHitRate: number | null; // exact start of the spot-price window; ties count
  yesterday: {
    mae: number | null;
    rmse: number | null;
    cheapest3hHitRate: number | null;
  };
  lastWeek: {
    mae: number | null;
    rmse: number | null;
    cheapest3hHitRate: number | null;
  };
  beatsBothBaselines: boolean;
  deployedEngine: "lightgbm" | "baseline" | "unavailable";
};
type ForecastDay = {
  date: Date;
  source: "official" | "forecast" | "mixed";
  avgSpotEurMwh: number;
  avgFinalCentsKwh: number;
  minFinalCentsKwh: number;
  maxFinalCentsKwh: number;
  confidence: "high" | "medium" | "low";
  outlook: "cheap" | "typical" | "expensive";
  text: string;
};
type ForecastWindow = {
  date: Date;
  from: Timestamp;
  to: Timestamp;
  hours: number;
  kwh: number | null;
  avgFinalCentsKwhP50: number;
  costEurP50: number | null;
  costEurP10: number | null;
  costEurP90: number | null;
  source: "official" | "forecast" | "mixed";
  confidence: "high" | "medium" | "low";
};
type ForecastSettings = {
  notifyChanges: boolean;
  minChangeCentsKwh: number;
  minChangePercent: number;
};
```

- `GET /electricity/forecast?days=7` → `ForecastData`. `days` is 1–7 (default 7), covering the next N complete Tallinn calendar days, D+1 through D+N. Published official prices always replace overlapping forecast intervals, including corrections and 15-minute slots. Official slots have p10=p50=p90, high confidence and null modelVersion. The model is hourly; an hour partially replaced by official quarter-hours is partitioned into quarter-hours with the remaining forecast quantiles unchanged. `resolutionMinutes:null` means mixed resolution. No interpolation creates extra market observations. Fixed contracts and dated network/fee/VAT rows use the same pricing implementation as `/electricity`. Missing dated tariffs return 503 `TARIFF_UNAVAILABLE` rather than an invented final price.
- `GET /electricity/forecast/accuracy` → `{area:'ee',unit:'EUR/MWh',modelVersion:string|null,evaluatedAt:Timestamp|null,period:{from:Date,to:Date}|null,method:'walk-forward',originHourUtc:8,weatherPolicy:'as-issued-only',metrics:ForecastMetric[],available:boolean,warnings:string[],updatedAt,stale}`. All seven horizon rows are present; unavailable metrics are null with zero samples. Training ends before each forecast origin; labels are excluded until their publication time. The “yesterday” baseline recursively repeats the latest already-published local-day profile when target-minus-one-day is not yet known. “Last week” uses only already-published prices and a documented local-hour/DST match. These restrictions apply equally to both baselines and the model. Window scores use elapsed three-hour windows inside the target calendar day; 23/25-hour days are retained. The metric compares spot windows to avoid depending on a user's historical tariffs.
- `GET /electricity/forecast/summary?language=et\|en\|ru&days=7` → `{language:'et'|'en'|'ru',days:ForecastDay[],modelVersion:string|null,generatedAt:Timestamp|null,available:boolean,warnings:string[],updatedAt,stale}`. Language defaults to the account preference, then et. Duration-weighted daily prices use the user's final tariff. Outlook compares complete days against their duration-weighted seven-day median: cheap ≤80%, expensive ≥120%, otherwise typical; when the median is nonpositive use an absolute 2 c/kWh difference instead. Text templates cite date, average, forecast/official status and uncertainty. Partial days are omitted, never presented as daily averages.
- `GET /electricity/forecast/best-days?hours=3&kwh=` → `{windows:ForecastWindow[],modelVersion:string|null,generatedAt:Timestamp|null,available:boolean,warnings:string[],updatedAt,stale}`. Hours are 0.25–24 in 0.25 increments; kwh, if provided, is >0 and ≤1000. Returns at most one complete consecutive window per day over D+1..D+7, sorted by P50 final cost, then time. Negative prices remain negative. Cost assumes uniformly distributed stated kWh across the selected elapsed duration; interval bounds are scenario sums, not a joint 80% cost guarantee. Missing data breaks a window.
- `GET /me/forecast-settings` → `{settings:ForecastSettings,updatedAt,stale}`; login required. Defaults: notifications false, minimum absolute change 2 c/kWh, minimum relative change 25%.
- `PUT /me/forecast-settings` → same response; partial strict settings body, notifyChanges boolean, minChangeCentsKwh 0.1–100, minChangePercent 1–500; login required. Significant changes require both thresholds against the previous stored complete-day forecast. Compare the same future date, final package and model snapshot; publish at most one owner-private notification per date/direction/day, respect push quiet hours, and never notify from stale forecasts. Notification type additionally accepts `forecast`; data is `{date,previousFinalCentsKwh,currentFinalCentsKwh,changePercent,suggestedWindow:ForecastWindow|null}`. No change alert is sent by default.
- `GET /admin/forecast` → `{sources:{id,name,configured,available,lastAttemptAt:Timestamp|null,lastSuccessAt:Timestamp|null,lastError:string|null,attribution,licenseUrl,gaps:string[]}[],datasets:{kind,area,rows,from:Timestamp|null,to:Timestamp|null}[],models:{version,status:'candidate'|'active'|'rejected'|'retired',createdAt,trainedThrough:Timestamp|null,reason:string|null}[],runs:{id,kind,status,startedAt,finishedAt:Timestamp|null,error:string|null}[],updatedAt,stale}`; verified administrator required. Provider credentials, training rows and artifact paths are never returned.

Existing automation POST/PATCH/GET shapes add these **optional input/defaulted output** params: `planning:'daily'|'deadline'` (default daily), `deadline:Timestamp|null` (default null), and `allowForecast:boolean` (default false). A deadline is required for deadline planning, must be in the next seven days, and is only accepted for `charge`/`cheapest_hours`. Duration/kWh becomes a single remaining task up to the deadline, rather than a repeated daily task; completion counts measured ON minutes since rule creation (or since the most recent deadline/target edit). Existing daily minimum-ON and continuous-runtime safety constraints still apply. Forecasts can reserve a future plan only when allowForecast=true. Execution requires fresh official prices for the current interval; an unpublished/stale interval cannot switch a load ON. Manual OFF and runtime cutoffs remain available independently. When official prices arrive or forecast/model/tariffs change, replace the tentative plan before execution. `/me/automations/:id/schedule?date=` retains its response and additionally returns `basis:'official'|'forecast'|'mixed'|'unavailable'`, `tentative:boolean`, `deadline:Timestamp|null` and `modelVersion:string|null`. The default date for deadline rules is the Tallinn start date of the task window; an explicit date filters the displayed intervals of that one task without duplicating its energy target. Existing action history and measured savings remain actual measurements, never projections.

Device scene type adds `electricity-week`. Its data is exactly the forecast summary response; it uses the electricity feature permission and is skipped when no complete day is available. The scene catalog/default scene list accepts the new type. Existing stored scene settings remain valid; no firmware UI is written by the backend. The existing private `/stream` schema adds `electricity.forecast.updated` with `{area:'ee',modelVersion:string|null,generatedAt:Timestamp,dates:Date[],updatedAt,stale:false}`; it is public market information, contains no user's final tariffs and supports the existing durable reconnect cursor.

The Python service is internal, binds to 127.0.0.1 by default, and uses `FORECAST_SERVICE_TOKEN` for every data/train/predict route. Node calls only configured `FORECAST_SERVICE_URL`; clients cannot override it. `/health` is liveness; `/ready` reports loaded artifact state without data/secrets. The internal API is documented in `/forecast/README.md` and its own FastAPI OpenAPI, not exposed by the public reverse proxy. Inference, jobs and collection have bounded timeouts/retries/circuit state. Candidate artifacts are immutable and versioned. Weekly retraining cannot replace an active horizon unless held-out last-30-day MAE and RMSE do not regress, and the walk-forward candidate beats both baselines on MAE/RMSE and has a cheapest-three-hour hit rate at least as high as both. Otherwise keep the previous qualifying version or use the validated better baseline, explicitly labeled baseline. Missing evaluation never promotes a model. Quantiles are monotonic, calibrated from strictly prior residuals, and confidence is low for baseline/unsupported or poorly covered horizons; official prices are not uncertain forecasts.

### v9 data provenance and pre-implementation verification

A weather-enhanced candidate may use original forecasts where their conservative availability precedes the origin, with explicit missing values before the verified archive begins. The twelve-month hybrid backtest records that changing feature availability and reports a separate fully supported-weather subset; it does not claim twelve months of original weather forecasts. It must pass the same baseline and incumbent checks before replacing the initial price/calendar model. Operational prediction collects already-published prices before exporting features, and checkpoints the most recent available daily weather run; unavailable sources retain real history and set stale/warning metadata.

Incumbent comparisons use matching archived out-of-sample origins. If those archives no longer cover the latest 30 days, replay the frozen incumbent only for later origins after its artifact was complete, using the same as-issued features and observed target labels. No later-fitted incumbent is replayed backward into earlier origins. At least twenty days of paired hours are required. A regressing replacement retains the coherent incumbent bundle and its original public evaluation period.

Elering's working, publicly reachable dashboard API does not establish an explicit commercial redistribution license. Attribution alone does not grant those rights; this local school/development backfill is not presented as commercial licensing clearance. Hosted Open-Meteo's separate noncommercial access restriction also applies. No restricted Energy-Charts price series is collected or incorporated into a derived model.

Deadline schedules additionally allow `status:'partial'` with reason `FUTURE_PRICES_UNAVAILABLE_MINIMUM_ONLY` or `OPTIMIZER_UNAVAILABLE_MINIMUM_ONLY`: only a safe official-price daily minimum has been reserved, and the complete task is not yet planned. The default schedule date is the rule-timezone start date (Tallinn by default). Future daily minimum-ON constraints may increase the reserved duration above the remaining task target; the returned expected kWh/cost reflects the actual reservation. Deadline completion counts bounded, observed ON time, not an unmeasured battery state. Measured costs use official interval prices; a counterfactual containing future forecasts cannot be reported as measured savings.

The private Python service additionally implements `POST /plan` (same bearer token): `{prices:number[],groups:number[],contiguous:boolean[],minimum:Record<string,number>,needed:number,maxRun:number,initialRun:number}` → `{status:'planned'|'infeasible'|'unavailable',selected:number[],objective:number|null,reason:string|null}`. Arrays have identical lengths ≤768; prices are final c/kWh for equal 15-minute slots, groups identify daily allowed windows, minimum values/needed/initialRun are nonnegative integer quarter counts, and maxRun is 1–96. `contiguous[i]` says slot i immediately follows slot i−1. A selected set must satisfy exact needed cardinality, per-group minima and maximum consecutive runtime, including an already-ON prefix. `objective` is the sum of selected unit prices, not euros. A bounded SciPy/HiGHS integer solve returns only a verified optimum; time/resource limits are unavailable, never permission to execute. Node validates every selected index and constraint again. This internal endpoint is not exposed by the public reverse proxy and is covered by the Python service tests/qualification separately from the public endpoint audit.

Accuracy rows describe the deployed strategy: a rejected model horizon reports the selected baseline's own historical MAE/RMSE, coverage and window hit rate, not the rejected candidate's lower error. The fixed fallback baseline is selected by completed validation MAE, then RMSE (weekly on a tie); its reported historical forecasts always use only published past prices. This is strategy selection for future operation, not retrospective per-day selection of the better realized baseline. Baseline residual bands use strictly preceding calibration data. Candidate metrics remain in `FORECAST.md`. Near zero, notification relative change uses `max(abs(previousFinalCentsKwh),0.1)` as its denominator.

Checked 2026-12-01: Elering `/api/nps/price` returned actual December 2023 EE/FI/LV/LT prices, and `/api/system/with-plan` returned historical Estonian production/consumption/renewable/solar fields. Elering's live OpenAPI at `/v3/api-docs` documents border capacity and physical-flow endpoints. Preserve Elering/Nord Pool attribution and original usage rights; no resale license is claimed. Missing production subtypes stay null: total renewable is not relabeled wind and residual fossil is not relabeled oil shale. Historical actual measurements are stored separately and cannot masquerade as an as-issued forecast.

Energy-Charts SE1/SE3 endpoints returned HTTP 200 **with a response-specific license prohibiting external/commercial use of raw or derived price data**. They are excluded from public forecasts, despite the API's general CC BY notice. Swedish zones use ENTSO-E only when `ENTSOE_TOKEN` is configured; no token is currently available. Fingrid requires a free `FINGRID_API_KEY` header, limited to one request per two seconds / 10,000 per day; no key is currently available. Adapters remain explicitly unverified/unavailable until authenticated reads succeed; they cannot be advertised as complete coverage. ENTSO-E/Fingrid credentials never enter logs, URLs returned to users or client responses. [Fingrid license/credit](https://data.fingrid.fi/en/about): CC BY 4.0, “Source Fingrid / data.fingrid.fi”. [API instructions](https://data.fingrid.fi/en/instructions).

Open-Meteo's historical weather and single-run endpoints returned temperature, wind at 100m, solar radiation and cloud cover. [Single-run documentation](https://open-meteo.com/en/docs/single-runs-api) distinguishes March 2024 ECMWF reconstructed hindcasts from original archives beginning April 2026 for most models. A hindcast is **not** accepted as an original historical forecast in the no-leakage backtest. The twelve-month benchmark can qualify a price/calendar-only model; weather-enhanced candidates require proven run availability and are evaluated only for supported dates. Observed/reanalysis weather is backfilled for research but excluded from future-target feature columns. A dataset row records observed/valid time, run initialization, conservative availableAt and provenance. No zero imputation hides absent sources. Ten fixed points span EE/FI/LV/LT; archive gaps are exposed. [Open-Meteo terms](https://open-meteo.com/en/terms) require attribution/CC BY 4.0 and restrict the hosted free API to noncommercial use; a commercial product needs separately permitted access. Backfill budgets honor weighted API-call limits and resume from committed checkpoints.

Calendar features are deterministic local-time EE/FI holidays/hour/weekday/DST and stored with the collected data. Public capacity snapshots are only available as of retrieval unless an original issue time is verified; current capacity must not be copied backward into a backtest. Unverifiable Estlink maintenance histories and free reusable historical TTF/carbon series are recorded as gaps and excluded rather than invented. Three-year collection is resumable and its actual row/date coverage appears in `/admin/forecast` and `FORECAST.md`; missing providers are never marked backfilled. Forecast outputs and reports name the data interval and model actually evaluated.

## v8 phase 1: hardening and operations

Documented before implementation. Existing v1–v7 paths and JSON shapes are preserved except the explicit security rules below. API errors retain `{error:{code:string,message:string}}`. Every response adds `X-Request-ID` (a server-generated UUID); it is also present in structured request/error logs. No request bodies, authorization headers or URL query strings are sent to error tracking.

- Cookie-authenticated and guest-cookie mutations require an `Origin` matching `PUBLIC_APP_URL` or `VITE_ORIGIN`. Non-browser clients must send that header. Cross-site requests remain forbidden. Device bearer requests do not borrow cookie identity. All write routes, including local-agent controls, are rate limited. The raw Stripe webhook added in phase 5 will use its own signature authentication rather than cookies.
- CORS allows the configured web origins with credentials. Untrusted origins never receive credentialed access. Upstream redirects are explicitly followed only after public-address/DNS validation; credentials are never forwarded to another origin. Public fetches reject private, link-local, reserved and metadata destinations. Locally connected home devices will use the explicitly registered LAN bridge introduced in phase 2.
- SSE durable messages use database fanout between API replicas. Delivery remains scoped by owner/device generation and reconnect cursor. A deployment drains existing connections before stopping the old replica; clients reconnect using the existing protocol.
- PostgreSQL stream appends take a transaction-level advisory lock so sequence IDs follow commit order; SQLite uses its serialized writer. When the broker is active, both local and remote durable messages pass through its ordered polling path. This prevents a local newer message from moving a client's cursor past an earlier remote message. The broker advances its idle cursor while no clients are connected.
- Public registration always creates a regular user. `ADMIN_EMAILS` is the eligibility allowlist for the operator-only `admin:grant` CLI; registering an allowlisted address does not grant privileges. The CLI requires a verified email, and administrator sessions require both the stored role and verified email. Seed jobs no longer promote accounts. Verification/reset links are delivered by configured SMTP and are never written to server logs, including development logs.

All timestamps below are ISO8601. The operational types are:

```ts
type JobRun = {
  id: string;
  name: string;
  status: "running" | "success" | "failed" | "skipped";
  trigger: string;
  startedAt: Timestamp;
  finishedAt: Timestamp | null;
  error: string | null;
};
type Circuit = {
  provider: string;
  state: "closed" | "open" | "half-open";
  failures: number;
  retryAt: Timestamp | null;
};
type DeadLetter = {
  id: string;
  provider: string;
  operation: string;
  code: string;
  attempts: number;
  firstFailedAt: Timestamp;
  lastFailedAt: Timestamp;
};
type ReadyFailure = {
  status: "not-ready";
  reason: "starting" | "draining" | "database";
};
type DeadLetterPage = {
  items: DeadLetter[];
  nextCursor: string | null;
  updatedAt: Timestamp;
  stale: false;
};
```

Operations contain a hash of the URL path, never credentials, query strings or response bodies.

| Endpoint                                          | Authentication                                                        | Exact success response                                                                                                                                                                                                                                                                     |
| ------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /live`                                       | public                                                                | 200 `{status:'ok',uptimeSeconds:number}`                                                                                                                                                                                                                                                   |
| `GET /ready`                                      | public                                                                | 200 `{status:'ready'}`; 503 `ReadyFailure` while starting, draining or disconnected                                                                                                                                                                                                        |
| `GET /metrics`                                    | bearer `METRICS_TOKEN` or an explicitly supplied administrator cookie | Prometheus text, `Content-Type:text/plain;version=0.0.4;charset=utf-8`; counters/histograms `hommik_http_requests_total`, `hommik_http_request_duration_seconds`, `hommik_job_duration_seconds`, `hommik_upstream_failures_total`; gauges `hommik_connected_devices`, `hommik_sse_clients` |
| `GET /api/v1/admin/status`                        | administrator session                                                 | `{version:'8.0.0',node:string,uptimeSeconds:number,ready:boolean,draining:boolean,sseClients:number,connectedDevices:number,deadLetterCount:number,locks:{name:string,expiresAt:Timestamp}[],circuits:Circuit[],jobs:JobRun[],updatedAt:Timestamp,stale:false}`                            |
| `GET /api/v1/admin/dead-letters?cursor=&limit=50` | administrator session                                                 | `DeadLetterPage`; limit 1–200; cursor is the last returned ID, newest failure then ID ordering                                                                                                                                                                                             |

The error hook is disabled without `SENTRY_DSN`; it implements Sentry's documented envelope protocol and sends sanitized server exceptions only. Prometheus access is disabled to anonymous callers even when no metrics token is configured. Mock operational fixtures use real fixture counts and deterministic circuit/failure examples; they never become production fallback data. Job leases and renewal use the database, and repeated ingestion writes remain upserts. Backup/deploy/soak scripts are operator tooling, not public API endpoints. A soak report says `running` until at least 86,400 real elapsed seconds have been observed; shortened runs never count as a 24-hour pass.

## v8 phase 2: smart home and final-price automation

This section is written before the phase-2 fixtures and implementation. All routes below use `/api/v1`, the existing error envelope, Origin rules and `updatedAt`/`stale` metadata. Account routes require their owner's cookie session; device routes require the paired device's bearer token and current generation. Secrets never appear in account DTOs, SSE, exports or logs. `INTEGRATIONS_KEY` is a base64-encoded 32-byte encryption key; credentials are encrypted with AES-256-GCM and account/integration-bound authenticated data. The isolated mock launcher uses public fixture credentials only.

Home Assistant supports a public HTTPS origin, or an explicitly owned Pi bridge for private LAN instances. Direct Shelly support uses the free Gen2+ LAN RPC interface through that bridge; it does not depend on Shelly Cloud. The cloud HTTP policy continues to reject private destinations. Agent commands allow only registered HA/Shelly operations, pin private LAN DNS, reject redirects and metadata/loopback addresses, and expire. Discovery uses bounded `_shelly._tcp` mDNS through `avahi-browse`. Device command secrets are HTTPS-only, memory-only at the agent and excluded from its display cache/proxy.

```ts
type HomeMeta = { updatedAt: Timestamp; stale: boolean };
type HomeIntegration = {
  id: string;
  kind: "homeassistant" | "shelly";
  name: string;
  transport: "public" | "agent";
  url: string;
  deviceId: string | null;
  connected: boolean;
  automationReady: boolean;
  indoorTemperatureEntityId: string | null;
  indoorHumidityEntityId: string | null;
  lastSuccessAt: Timestamp | null;
  lastError: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type OptionalHomeIntegration = HomeIntegration | null;
type OptionalHomeText = string | null;
type HomeEntity = {
  integrationId: string;
  id: string;
  name: string;
  domain: "light" | "switch" | "climate" | "sensor";
  state: string;
  unit: string | null;
  deviceClass: string | null;
  temperatureC: number | null;
  targetC: number | null;
  minC: number | null;
  maxC: number | null;
  humidityPct: number | null;
  powerW: number | null;
  energyKwh: number | null;
  available: boolean;
  updatedAt: Timestamp;
  stale: boolean;
};
type DiscoveredHomeDevice = {
  name: string;
  url: string;
  model: string | null;
  mac: string | null;
  gen: number | null;
};
type HomeActionResult =
  | null
  | {
      kind: "refresh";
      entities: HomeEntity[];
      truncated: boolean;
      automationReady: boolean;
    }
  | { kind: "discovery"; devices: DiscoveredHomeDevice[] }
  | { kind: "service"; entity: HomeEntity };
type HomeAction = {
  id: string;
  integrationId: string | null;
  entityId: string | null;
  kind: "refresh" | "switch" | "temperature" | "discover";
  status: "queued" | "running" | "succeeded" | "failed" | "expired";
  createdAt: Timestamp;
  finishedAt: Timestamp | null;
  error: string | null;
  result: HomeActionResult;
};
type HomeControl = {
  requestId: UUID;
  entityId: string;
  action: "on" | "off" | "toggle" | "temperature";
  temperatureC?: number;
};
type IndoorReadings = HomeMeta & {
  temperatureC: number | null;
  humidityPct: number | null;
  available: boolean;
  sensors: {
    integrationId: string;
    entityId: string;
    kind: "temperature" | "humidity";
    available: boolean;
  }[];
};
type AutomationParams = {
  hours: number | null;
  targetKwh: number | null;
  powerKw: number | null;
  powerEntityId: string | null;
  energyEntityId: string | null;
  windowFrom: HHMM;
  windowTo: HHMM;
  priceLimitCentsKwh: number | null;
  minOnMinutesPerDay: number;
  maxRuntimeMinutes: number;
};
type AutomationRule = {
  id: string;
  integrationId: string;
  entityId: string;
  name: string;
  kind: "cheapest_hours" | "charge" | "price_limit";
  enabled: boolean;
  params: AutomationParams;
  override: { mode: "auto" | "on" | "off"; until: Timestamp | null };
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type AutomationInput = {
  integrationId: string;
  entityId: string;
  name: string;
  kind: AutomationRule["kind"];
  enabled?: boolean;
  params: Partial<AutomationParams>;
};
type AutomationSchedule = HomeMeta & {
  ruleId: string;
  date: DateOnly;
  timezone: string;
  status: "planned" | "unavailable";
  reason: string | null;
  intervals: {
    from: Timestamp;
    to: Timestamp;
    avgFinalCentsKwh: number;
    kwh: number | null;
    costEur: number | null;
    reason: "cheapest" | "minimum_runtime";
  }[];
  expectedKwh: number | null;
  totalCostEur: number | null;
  uniformCostEur: number | null;
  expectedSavingsEur: number | null;
};
type AutomationAction = {
  id: string;
  ruleId: string;
  on: boolean;
  plannedAt: Timestamp;
  expiresAt: Timestamp;
  status:
    | "queued"
    | "running"
    | "succeeded"
    | "failed"
    | "expired"
    | "cancelled";
  attempts: number;
  finishedAt: Timestamp | null;
  error: string | null;
};
type AutomationSavings = HomeMeta & {
  month: YearMonth;
  rules: {
    ruleId: string;
    name: string;
    measuredKwh: number | null;
    shiftedKwh: number | null;
    actualCostEur: number | null;
    uniformCostEur: number | null;
    savingsEur: number | null;
    measurement: "meter" | "power-integration" | "unavailable";
    coverageMinutes: number;
    projectedSavingsEur: number | null;
  }[];
};
```

`HHMM` is local `00:00`–`23:59`; equal window endpoints mean the full local day, and an end before its start crosses midnight. `YearMonth` is `YYYY-MM`. `cheapest_hours` requires `hours` in quarter-hour increments; `charge` requires positive `targetKwh` and `powerKw`; `price_limit` requires a threshold. Defaults are the full local day, no minimum and a 120-minute maximum continuous run. Unknown power produces null cost projections rather than an invented load. Plans use the owner's dated FINAL c/kWh, including network bands and VAT, and actual elapsed slot lengths across DST. Random-time comparison means uniform consumption over the allowed window, excluding unchanged monthly fixed charges.

Optional `energyEntityId` or `powerEntityId` selects a sensor from the same integration when HA exposes a plug's meter separately from its relay. An explicit energy meter takes priority over power integration; otherwise a plug's own meter/power is used. A price cap belongs to `price_limit`; duration/charge rules use their target duration and continuous-runtime constraints.

Today's plan is refreshed for the remaining allowed slots using observed ON minutes, so missed cheap hours do not count as completed heating. Gaps longer than five minutes never count as confirmed runtime. Future-day plans cover the whole window. Projection fields describe the remaining planned consumption; measured monthly savings remain separate. Changing an integration's URL or bridge disables its existing rules and cancels pending commands before the new connection is verified.

The supplied HA package serializes switch commands, retains controlled loads across HA restarts, and checks expired loads each minute to recover after script reloads. Its timers require HA to be running; restart cleanup switches tracked loads off when HA returns. Shelly uses its own device timer. [HA scripts](https://www.home-assistant.io/integrations/script/), [persistent input text](https://www.home-assistant.io/integrations/input_text/) and [configuration packages](https://www.home-assistant.io/docs/configuration/packages/) were checked on 2026-12-01; installation and a real relay test are still required for each user's HA instance.

| Endpoint                                           | Exact request and success response                                                                                                                                                                                                                                            |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /me/integrations`                             | `{integrations:HomeIntegration[],...HomeMeta}`                                                                                                                                                                                                                                |
| `GET /me/integrations/homeassistant`               | `{integration:OptionalHomeIntegration,available:boolean,reason:OptionalHomeText,...HomeMeta}`                                                                                                                                                                                 |
| `PUT /me/integrations/homeassistant`               | `{url,name?,token?,transport?,deviceId?,indoorTemperatureEntityId?,indoorHumidityEntityId?}` → `{integration:HomeIntegration,action:HomeAction,...HomeMeta}`. First connection and URL changes require a token. Connection remains unconfirmed until a real refresh succeeds. |
| `DELETE /me/integrations/homeassistant`            | 204; disable its rules and cancel pending ON actions before erasing credentials                                                                                                                                                                                               |
| `GET /me/integrations/homeassistant/entities`      | `{items:HomeEntity[],truncated:boolean,available:boolean,...HomeMeta}`                                                                                                                                                                                                        |
| `POST /me/integrations/homeassistant/services`     | `HomeControl` → 202 `{action:HomeAction,...HomeMeta}`; toggle resolves once from fresh state, retries use absolute on/off                                                                                                                                                     |
| `GET /me/integrations/indoor`                      | `IndoorReadings`                                                                                                                                                                                                                                                              |
| `GET /me/integrations/shelly`                      | `{integrations:HomeIntegration[],...HomeMeta}`                                                                                                                                                                                                                                |
| `POST /me/integrations/shelly`                     | `{deviceId,url,name,password?}` → 201 `{integration:HomeIntegration,action:HomeAction,...HomeMeta}`                                                                                                                                                                           |
| `POST /me/integrations/shelly/discover`            | `{deviceId}` → 202 `{action:HomeAction,...HomeMeta}`                                                                                                                                                                                                                          |
| `GET /me/integrations/shelly/:id`                  | `{integration:HomeIntegration,items:HomeEntity[],...HomeMeta}`                                                                                                                                                                                                                |
| `DELETE /me/integrations/shelly/:id`               | 204; same rule/credential cleanup as HA                                                                                                                                                                                                                                       |
| `POST /me/integrations/shelly/:id/switch`          | `HomeControl` with `entityId` such as `switch:0`; only on/off/toggle → 202 `{action:HomeAction,...HomeMeta}`                                                                                                                                                                  |
| `GET /me/integrations/actions/:id`                 | `{action:HomeAction,...HomeMeta}`; private action polling, including discovery results                                                                                                                                                                                        |
| `GET /me/automations`                              | `{rules:AutomationRule[],...HomeMeta}`                                                                                                                                                                                                                                        |
| `POST /me/automations`                             | `AutomationInput` → 201 `{rule:AutomationRule,...HomeMeta}`                                                                                                                                                                                                                   |
| `GET /me/automations/:id`                          | `{rule:AutomationRule,...HomeMeta}`                                                                                                                                                                                                                                           |
| `PATCH /me/automations/:id`                        | partial `AutomationInput` → `{rule:AutomationRule,...HomeMeta}`                                                                                                                                                                                                               |
| `DELETE /me/automations/:id`                       | 204; disable, cancel pending ONs and request OFF for a load controlled by this rule                                                                                                                                                                                           |
| `GET /me/automations/:id/schedule?date=`           | `AutomationSchedule`; default today in the owner's timezone; unavailable future prices produce no invented intervals/costs                                                                                                                                                    |
| `POST /me/automations/:id/override`                | `{mode:'auto' or 'on' or 'off',until?:Timestamp}` → `{rule:AutomationRule,...HomeMeta}`; on/off needs a future expiry, ON remains bounded by maximum runtime                                                                                                                  |
| `GET /me/automations/:id/actions?cursor=&limit=20` | `{items:AutomationAction[],nextCursor:string or null,...HomeMeta}`; newest planned time then ID, limit 1–100                                                                                                                                                                  |
| `GET /me/automations/savings?month=`               | `AutomationSavings`; default current local month. Savings use measured consumption against the explicitly modeled uniform baseline. Missing measurements are null.                                                                                                            |
| `GET /devices/:id/home`                            | device-only `{integrations:HomeIntegration[],entities:HomeEntity[],automations:AutomationRule[],indoor:IndoorReadings,...HomeMeta}` for its current owner                                                                                                                     |
| `POST /devices/:id/home/actions`                   | `HomeControl & {integrationId:string}` → 202 `{action:HomeAction,...HomeMeta}`                                                                                                                                                                                                |
| `POST /devices/:id/automations/:ruleId/override`   | same override body/result, scoped to this device's owner                                                                                                                                                                                                                      |

Internal agent transport, excluded from its browser proxy/cache:

```ts
type HomeCommand = {
  id: string;
  claimToken: UUID;
  generation: number;
  integrationId: string | null;
  kind: "homeassistant" | "shelly" | "discover";
  operation: "refresh" | "switch" | "temperature" | "discover";
  url: string | null;
  secret: string | null;
  entityId: string | null;
  on: boolean | null;
  temperatureC: number | null;
  maxRuntimeSeconds: number | null;
  preferred: string[];
  expiresAt: Timestamp;
  serverTime: Timestamp;
};
// POST /devices/:id/home-commands/claim {} → {commands:HomeCommand[],...HomeMeta}
// POST /devices/:id/home-commands/:commandId/result
// {claimToken:UUID,success:boolean,observation?:HomeObservation,errorCode?:string} → 204
type HaState = {
  entity_id: string;
  state: string;
  attributes: Record<string, string | number | boolean | null>;
};
type HomeObservation =
  | {
      kind: "ha";
      states: HaState[];
      temperatureUnit: string;
      automationReady: boolean;
      truncated: boolean;
    }
  | { kind: "shelly"; status: Record<string, unknown> }
  | { kind: "discovery"; devices: DiscoveredHomeDevice[] };
```

Claims are transactional and generation-bound, at most ten commands, with a 60-second execution lease. Each claim has a fresh token; late results from an earlier attempt are rejected. The agent handles one command per claim and completes it within 45 seconds. Results are idempotent and accept at most 100 bounded raw entity observations, normalized centrally by the backend. HA attributes are limited to friendly_name, unit_of_measurement, device_class, temperature_unit, current_temperature, temperature, min_temp, max_temp and current_humidity. Expired ONs never execute. Secrets exist only in the authenticated claim response and encrypted server storage; diagnostic/user action DTOs exclude them. Every control uses a caller UUID for idempotency; reusing it for different input is a conflict. The agent reports observed state rather than treating an HTTP acknowledgement as a measured result.

Automations require a device-side failsafe. Shelly ON uses a flip-back timer reduced to the original absolute expiry on every retry. HA automation requires the supplied `hommik_safe_switch` script and persistent controlled-load helper, including restart cleanup; ordinary HA state/service access remains available without those automation helpers. No automatic ON is issued if the required safety support is absent. Maximum continuous runtime and explicit manual OFF take priority; a configured daily minimum can override a price cap and is labeled `minimum_runtime`. Infeasible constraints or absent prices return an unavailable plan and a private notification. Actions are logged, retried with bounded backoff and failed visibly. Power/energy sampling distinguishes meter readings from power integration; gaps/resets do not become fabricated savings.

New owner-private SSE messages: `home.updated` → `{integrationId:string,entities:HomeEntity[],...HomeMeta}` and `automation.updated` → `{ruleId:string,reason:string,...HomeMeta}`. They require a recipient; broadcasts are rejected. `device.home.updated` has the same payload as `home.updated`, scoped to each currently paired owner device and its generation. Display clients refresh their scoped home snapshot after that event, without acquiring an account cookie or any HA token. Changed schedule fingerprints emit `automation.updated` with reason `schedule`. OFF commands take priority over ON/temperature, refresh and discovery work. LAN fetch failures appear in the existing dead-letter view using generic provider IDs and hashed operations, never private addresses or tokens.

Notification `type` adds `automation`; its existing `data` contains `{ruleId:string,errorCode:string}`. Successful control observations and daily consumption aggregates are retained for 90 days; refresh command results expire after an hour. No raw sensor-history feed or plaintext credential export is introduced.

Sources verified on 2026-12-01: [HA REST API](https://contributors.home-assistant.io/core/internals/rest-api/) and [Shelly authentication](https://shelly-api-docs.shelly.cloud/gen2/General/Authentication/), [Switch RPC](https://shelly-api-docs.shelly.cloud/gen2/ComponentsAndServices/Switch/) and [mDNS](https://shelly-api-docs.shelly.cloud/gen2/General/mDNS/) documentation return successfully. These local interfaces have no paid API tier or redistribution requirement; preserve the Home Assistant/Shelly product attribution. HA credentials and physical Shelly/Pi hardware have not been supplied, so authenticated/physical interoperability remains explicitly unverified rather than claimed from a simulator. No cloud relay, paid Shelly endpoint or public demo data is used as production fallback.

## v8 phase 3: calendars, household space and reminders

Written before fixtures and implementation. New paths use `/api/v1` and the existing error envelope and `updatedAt`/`stale` metadata (`Meta` below). Account routes require a cookie session and the existing Origin checks. Household reads/writes require current membership; membership, invitations, deletion and ownership transfer require the household owner. Members may edit shared lists, notes and reminders, and attach only their own paired devices. Device routes require that device's bearer token and current generation. Secrets, ICS subscription URLs and OAuth tokens are excluded from DTOs, SSE, exports and logs.

```ts
type Meta = { updatedAt: Timestamp; stale: boolean };
type CalendarKind = "google" | "outlook" | "ics";
type CalendarConnection = {
  id: string;
  kind: CalendarKind;
  name: string;
  color: string;
  ownerId: string;
  ownerName: string;
  householdId: string | null;
  displayOnDevices: boolean;
  sourceHost: string;
  connected: boolean;
  canCreate: boolean;
  lastSuccessAt: Timestamp | null;
  lastError: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type CalendarView = {
  id: string;
  name: string;
  color: string;
  ownerId: string;
  ownerName: string;
};
type AgendaEvent = {
  id: string;
  calendarIds: string[];
  title: string;
  description: string | null;
  from: Timestamp;
  to: Timestamp;
  allDay: boolean;
  location: string | null;
  url: string | null;
};
type Agenda = Meta & {
  from: Timestamp;
  to: Timestamp;
  timezone: string;
  calendars: CalendarView[];
  items: AgendaEvent[];
  available: boolean;
  truncated: boolean;
  unavailableConnectionIds: string[];
};
type Household = {
  id: string;
  name: string;
  ownerId: string;
  role: "owner" | "member";
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type HouseholdMember = {
  userId: string;
  displayName: string;
  role: "owner" | "member";
  joinedAt: Timestamp;
};
type HouseholdDevice = {
  id: string;
  name: string;
  room: string | null;
  ownerId: string;
};
type HouseholdInvite = {
  id: string;
  email: string;
  status: "pending" | "accepted" | "revoked" | "expired";
  delivery: "queued" | "sent" | "failed";
  lastError: string | null;
  expiresAt: Timestamp;
  createdAt: Timestamp;
};
type SharedItem = {
  id: string;
  listId: string;
  text: string;
  quantity: string | null;
  done: boolean;
  version: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type SharedList = {
  id: string;
  householdId: string;
  name: string;
  kind: "todo" | "shopping";
  version: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  items: SharedItem[];
};
type HouseholdNote = {
  id: string;
  householdId: string;
  text: string;
  pinned: boolean;
  version: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type ReminderSchedule = {
  startDate: DateOnly;
  time: HHMM;
  timezone: string;
  repeat: "once" | "daily" | "weekly" | "monthly";
  weekdays: number[];
  monthDay: number | null;
};
type HouseholdReminder = {
  id: string;
  householdId: string;
  title: string;
  enabled: boolean;
  schedule: ReminderSchedule;
  nextAt: Timestamp | null;
  lastTriggeredAt: Timestamp | null;
  lastError: string | null;
  version: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
type HouseholdNotice = {
  id: string;
  householdId: string;
  reminderId: string;
  title: string;
  scheduledFor: Timestamp;
  createdAt: Timestamp;
  readAt: Timestamp | null;
  late: boolean;
};
type ParcelBookmark = {
  id: string;
  ownerId: string;
  householdId: string | null;
  carrier: "omniva" | "dpd" | "smartposti";
  label: string;
  trackingCode: string;
  trackingUrl: string;
  mode: "manual";
  createdAt: Timestamp;
};
type HouseholdSpace = Meta & {
  household: Household | null;
  lists: SharedList[];
  notes: HouseholdNote[];
  reminders: HouseholdReminder[];
  notices: HouseholdNotice[];
  parcels: ParcelBookmark[];
};
```

Colours are `#RRGGBB`. Calendars are private by default: `householdId:null`, `displayOnDevices:false`. Sharing to a household explicitly makes its events visible to current members and their attached displays. `displayOnDevices:true` separately permits the owner's devices to show an otherwise private calendar. Removing membership detaches that member's calendar/parcel shares and devices; it does not erase their private credentials. Google and Outlook initially use the account's primary/default calendar. OAuth uses a ten-minute single-use state bound to the current session, PKCE and encrypted verifier/tokens. Logout/session replacement invalidates pending authorization. A frontend callback exchanges `{code,state}` with the complete endpoint; provider credentials never pass through the browser.

Calendar subscriptions accept public `https:` URLs; `webcal:` is normalized to HTTPS. Userinfo, private/metadata destinations and unsafe redirects remain forbidden. ICS input is bounded to 1 MB, parsing/recurrence expansion runs in an isolated worker with memory/time limits, and attachments/remote timezone URLs are never fetched. Declared VTIMEZONE definitions stay inside that worker; unknown undeclared timezones fail explicitly. All-day events retain their local dates. Events are merged by UID, times and normalized title; `calendarIds` retains their origins. Results are limited to 1,000 events and identify truncation. Source caches last five minutes and retain real last-good data on failure. `available:false` with no connections is a normal empty state.

Register `PUBLIC_APP_URL + '/connect/calendar/callback'` as the provider redirect URI. The frontend callback sends its code/state to the authenticated complete endpoint and does not store tokens. Each account can connect at most ten calendars. Date queries accept real dates from 2000 through 2100 and return one or seven local calendar days.

New calendar events have a positive duration of at most 31 days. All-day creation requires local midnight boundaries in the account timezone. Creation is disabled unless `CALENDAR_WRITES_ENABLED=true`, and also requires a connection granted the write scope. Household ownership transfers revoke outstanding invitations.

Shared row versions are positive signed 32-bit integers. Calendar expansion uses the calendar owner's timezone for floating times, preserves all-day dates for the viewer, and includes a one-day query buffer on both sides for timezone boundaries. Malformed provider responses return 502 `CALENDAR_SOURCE_INVALID`.

| Endpoint                                             | Exact request and success response                                                                                                                                                                                                      |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /me/calendars/connections`                      | `{connections:CalendarConnection[],providers:{id:CalendarKind,available:boolean,creationEnabled:boolean}[],...Meta}`                                                                                                                    |
| `POST /me/calendars/ics`                             | `{name,url,color,householdId?,displayOnDevices?}` → 201 `{connection:CalendarConnection,...Meta}`                                                                                                                                       |
| `POST /me/calendars/oauth/:provider/start`           | provider `google` or `outlook`; `{name,color,householdId?,displayOnDevices?}` → `{authorizationUrl:string,stateExpiresAt:Timestamp,...Meta}`                                                                                            |
| `POST /me/calendars/oauth/:provider/complete`        | `{code:string,state:string}` → `{connection:CalendarConnection,...Meta}`                                                                                                                                                                |
| `PATCH /me/calendars/connections/:id`                | `{name?,color?,householdId?,displayOnDevices?}` → `{connection:CalendarConnection,...Meta}`                                                                                                                                             |
| `DELETE /me/calendars/connections/:id`               | 204; erase credentials and cached events                                                                                                                                                                                                |
| `GET /me/agenda?date=&days=1`                        | `Agenda`; days is 1 or 7, default date is today in the owner's timezone; includes owned calendars and household shares                                                                                                                  |
| `POST /me/calendars/connections/:id/events`          | `{requestId:UUID,title,from:Timestamp,to:Timestamp,allDay?:boolean,location?:string}` → 201 `{event:AgendaEvent,...Meta}`; disabled by default; 503 `CALENDAR_WRITES_DISABLED`, or 403 `CALENDAR_READ_ONLY` for ICS/insufficient scopes |
| `GET /me/households`                                 | `{households:Household[],...Meta}`                                                                                                                                                                                                      |
| `POST /me/households`                                | `{name:string}` → 201 `{household:Household,...Meta}`                                                                                                                                                                                   |
| `GET /households/:id`                                | `{household:Household,members:HouseholdMember[],devices:HouseholdDevice[],...Meta}`                                                                                                                                                     |
| `PATCH /households/:id`                              | owner `{name:string}` → `{household:Household,...Meta}`                                                                                                                                                                                 |
| `DELETE /households/:id`                             | owner, 204; erase the shared space and detach its devices                                                                                                                                                                               |
| `POST /households/:id/transfer`                      | owner `{userId:string}` selecting an existing verified member → `{household:Household,...Meta}`; previous owner remains a member                                                                                                        |
| `GET /households/:id/invites`                        | owner `{invites:HouseholdInvite[],...Meta}`                                                                                                                                                                                             |
| `POST /households/:id/invites`                       | verified owner `{email:string}` → 202 `{invite:HouseholdInvite,...Meta}`; at most five/hour; 503 `EMAIL_NOT_CONFIGURED` without SMTP; delivery is queued and retried                                                                    |
| `DELETE /households/:id/invites/:inviteId`           | owner, 204; invalidate an unused invitation                                                                                                                                                                                             |
| `POST /me/household-invites/accept`                  | verified recipient `{token:string}` → `{household:Household,...Meta}`; email must match, seven-day expiry, single use; token arrives by email only                                                                                      |
| `DELETE /households/:id/members/:userId`             | owner removes a member, or a member leaves; 204; owner must transfer/delete before leaving                                                                                                                                              |
| `PUT /households/:id/devices/:deviceId`              | `{}`; attach the caller's paired device → `{household:Household,...Meta}`; a device belongs to one shared space                                                                                                                         |
| `DELETE /households/:id/devices/:deviceId`           | device owner or household owner, 204; detach shared content without unpairing the device                                                                                                                                                |
| `GET /households/:id/space`                          | `HouseholdSpace`                                                                                                                                                                                                                        |
| `POST /households/:id/lists`                         | `{name,kind:'todo' or 'shopping'}` → 201 `{list:SharedList,...Meta}`                                                                                                                                                                    |
| `PATCH /households/:id/lists/:listId`                | `{name:string,version:number}` → `{list:SharedList,...Meta}`                                                                                                                                                                            |
| `DELETE /households/:id/lists/:listId`               | 204                                                                                                                                                                                                                                     |
| `POST /households/:id/lists/:listId/items`           | `{text:string,quantity?:string}` → 201 `{item:SharedItem,...Meta}`                                                                                                                                                                      |
| `PATCH /households/:id/lists/:listId/items/:itemId`  | `{version:number,text?,quantity?:string or null,done?:boolean}` → `{item:SharedItem,...Meta}`                                                                                                                                           |
| `DELETE /households/:id/lists/:listId/items/:itemId` | 204                                                                                                                                                                                                                                     |
| `POST /households/:id/notes`                         | `{text:string,pinned?:boolean}` → 201 `{note:HouseholdNote,...Meta}`                                                                                                                                                                    |
| `PATCH /households/:id/notes/:noteId`                | `{version:number,text?,pinned?}` → `{note:HouseholdNote,...Meta}`                                                                                                                                                                       |
| `DELETE /households/:id/notes/:noteId`               | 204                                                                                                                                                                                                                                     |
| `POST /households/:id/reminders`                     | `{title:string,schedule:ReminderSchedule,enabled?:boolean}` → 201 `{reminder:HouseholdReminder,...Meta}`                                                                                                                                |
| `PATCH /households/:id/reminders/:reminderId`        | `{version:number,title?,schedule?:ReminderSchedule,enabled?:boolean}` → `{reminder:HouseholdReminder,...Meta}`                                                                                                                          |
| `DELETE /households/:id/reminders/:reminderId`       | 204                                                                                                                                                                                                                                     |
| `POST /households/:id/notices/:noticeId/read`        | `{}` → 204; shared display notice acknowledgement; personal inbox read state remains independent                                                                                                                                        |
| `GET /parcels/carriers`                              | `{carriers:{id:'omniva' or 'dpd' or 'smartposti',name:string,trackingUrl:string,automaticTracking:false,reason:'NO_VERIFIED_FREE_API'}[],...Meta}`                                                                                      |
| `GET /me/parcels`                                    | `{items:ParcelBookmark[],...Meta}`; owned bookmarks and current household shares                                                                                                                                                        |
| `POST /me/parcels`                                   | `{carrier,label,trackingCode,householdId?}` → 201 `{parcel:ParcelBookmark,...Meta}`; codes encrypted at rest; explicit household sharing only                                                                                           |
| `DELETE /me/parcels/:id`                             | bookmark owner, 204                                                                                                                                                                                                                     |
| `GET /devices/:id/household`                         | `HouseholdSpace`; unlinked displays get `household:null` and empty arrays                                                                                                                                                               |
| `GET /devices/:id/agenda?date=&days=1`               | `Agenda`, restricted to opted-in owner calendars and its currently attached household                                                                                                                                                   |
| `POST /devices/:id/household/actions`                | `HouseholdScreenAction` below → `{resource:'item' or 'note' or 'notice',id:string,version:number or null,...Meta}`                                                                                                                      |

```ts
type HouseholdScreenAction =
  | { kind: "item.create"; listId: string; text: string; quantity?: string }
  | {
      kind: "item.update";
      listId: string;
      itemId: string;
      version: number;
      text?: string;
      quantity?: string | null;
      done?: boolean;
    }
  | { kind: "item.delete"; listId: string; itemId: string }
  | { kind: "note.create"; text: string; pinned?: boolean }
  | {
      kind: "note.update";
      noteId: string;
      version: number;
      text?: string;
      pinned?: boolean;
    }
  | { kind: "note.delete"; noteId: string }
  | { kind: "notice.read"; noticeId: string };
```

Limit names/titles to 100 characters, list item text to 240, quantities to 40, notes to 1,000, and tracking codes to 6–64 ASCII letters/digits/hyphens. A household supports ten members, ten lists with 100 items each, 50 notes and 100 reminders. An account may own three households and join ten. Versioned mutations return 409 `VERSION_CONFLICT` when another writer changed the row; clients reload before retrying. Calendar/event and list/note text is treated as text, never executable markup.

Reminder weekdays use ISO Monday=1 through Sunday=7. Weekly schedules require weekdays; monthly schedules require `monthDay` 1–31 and skip months without that day. Nonexistent DST wall times move forward by the DST gap; repeated wall times fire once, at the earlier occurrence. A minute job uses unique occurrence records, a durable household notice and personal inbox notifications. Optional push follows existing VAPID/quiet-hour settings. Late notices retain their original `scheduledFor`; occurrences older than 24 hours are skipped with `lastError:'MISSED_WHILE_OFFLINE'`. Notification `type` adds `reminder`, with `data:{householdId,reminderId,scheduledFor}`. Invitations retain only hashed acceptance tokens plus an encrypted delivery envelope; failed delivery is retried and visible in the owner's invite status. There is no plaintext token-return endpoint.

Private SSE additions: `calendar.updated` → `{connectionId:string,...Meta}`; `household.updated` and `device.household.updated` → `{householdId:string,resource:'list'|'item'|'note'|'reminder'|'notice'|'member'|'device'|'calendar'|'parcel'|'deleted',id:string,reset:boolean,...Meta}`; `device.agenda.updated` → `Meta`. Account messages require recipients. Device messages require the current owner/generation; reset events invalidate only the agent's household/agenda cache and pending private responses. Removed members receive a final reset, and no subsequent shared data. These display endpoints are added to its authenticated local proxy; invitation/OAuth/owner-management endpoints are not.

`DELETE /me` additionally returns 409 `HOUSEHOLD_TRANSFER_REQUIRED` when the caller owns a household with other members; transfer ownership or explicitly delete that shared space first. Existing account deletion otherwise remains unchanged. Calendar secrets are encrypted using `INTEGRATIONS_KEY`; snapshots and OAuth states cascade when a connection/account is erased. Shared notices expire after 30 days, sent/expired invitation delivery envelopes after seven days, and pending OAuth states after ten minutes. Calendar event creation remains off unless `CALENDAR_WRITES_ENABLED=true` and new OAuth consent granted write scope; ICS always stays read-only.

Sources checked 2026-12-01: [Google events](https://developers.google.com/workspace/calendar/api/v3/reference/events/list) and [OAuth](https://developers.google.com/identity/protocols/oauth2/web-server); [Microsoft calendarView](https://learn.microsoft.com/en-us/graph/api/calendar-list-calendarview?view=graph-rest-1.0) and [PKCE flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow). Both discovery documents returned 200; authenticated calendar URLs returned the expected 401 without credentials, so authenticated interoperability remains unverified until app credentials and user consent are provided. Google/Microsoft personal calendar APIs require registered OAuth apps; no paid data feed is substituted. User ICS feeds remain subject to their publisher's terms; a [GOV.UK ICS feed](https://www.gov.uk/bank-holidays/england-and-wales.ics) returned 200 for parser qualification and is not a production fallback. The unmodified [ical.js](https://github.com/kewisch/ical.js) parser is MPL-2.0; its license is retained with the dependency.

Automatic Omniva/DPD/SmartPosti status polling is excluded from this delivery: no reusable free public API was verified. [Omniva's customer API](https://developer.omniva.ee/) and [DPD's integration documentation](https://www.dpd.com/ee/en/moduli-dostavki/) describe customer integrations. [SmartPosti's public tracking page](https://www.smartposti.ee/en/tracking) is reachable, but its backing API was not verified. Saved codes open official carrier tracking pages; no shipment state or arrival notification is invented. This is an explicit capability limitation, not a fixture fallback or a claim that the carriers lack working customer systems.

## Earlier v7 contract

Calendar timezone conversion uses the derived [Unicode CLDR Windows zones mapping](https://github.com/unicode-org/cldr/blob/main/common/supplemental/windowsZones.xml), checked 2026-12-01 under Unicode-3.0. The source hash is retained in `backend/src/data/windows-zones.source.json` and the complete notice in `backend/licenses/CLDR.txt`, including in the API container. This reference dataset has no runtime network dependency. Google and Microsoft event creation follow their documented deterministic event ID / transaction ID mechanisms; no attendee invitations are requested by Hommik.

V7 also extends the existing Notification `type` union with `digest`. A scheduled in-app/push digest creates one owner-scoped inbox item per user/date with `data:{date:YYYY-MM-DD}`; configured push uses that same item and respects quiet hours. Email remains verification-gated. Digest notifications do not masquerade as alert-rule matches.

QR short links remain usable for up to seven days, or until the display is unpaired. Expired scene plans are retained for 24 hours for offline feedback validation; engagement records for 30 days, repeat history/actions for seven days and expired pairing/account/guest tokens until the next cleanup. The daily cleanup also removes learning rows untouched for 180 days. Position streams send at most one snapshot batch per layer per second per connection.

## v7: paired wall displays and Raspberry Pi agent

This revision is documented before device fixtures and implementation. It incorporates v5 and v6 below; existing account APIs remain under `/api/v1`. Device tokens are distinct from account sessions and cannot call private account, auth, export, delete or administrator APIs. Owner routes require a cookie account session. Bearer device credentials authorize only that device's allowed operations. An unpaired device receives no current or previous owner's data.

In `dev:mock` only, `maps@hommik.example` / `Hommik-demo-2026!` is the fixture administrator and owns `fixture-wall-display`. Its fixture device bearer token is documented in `backend/src/mocks/data/v7.json`. These public development credentials never seed a real database.

```ts
type ScreenSize = {
  widthPx: number;
  heightPx: number;
  diagonalInch: number | null;
};
type SceneType =
  | "news"
  | "weather"
  | "electricity"
  | "markets"
  | "world-event"
  | "baltic"
  | "transport"
  | "calendar"
  | "digest"
  | "signals";
type DeviceDisplaySettings = {
  orientation: "portrait" | "landscape";
  rotationDegrees: 0 | 90 | 180 | 270;
  screenSize: ScreenSize;
  scenes: { type: SceneType; enabled: boolean; durationSec: number }[];
  sceneOrder: "smart" | "fixed";
  fixedZones: { top: "clock-weather-electricity"; bottom: "ticker" | "none" };
  idleReturnSec: number;
  nightMode: {
    enabled: boolean;
    from: string;
    to: string;
    behaviour: "dim" | "clock-only" | "off";
    brightness: number;
  };
  dayBrightness: number;
  performance: "auto" | "full" | "lite";
  burnInProtection: boolean;
  revision: number;
  updatedAt: Timestamp;
};
type DeviceHealth = {
  appVersion: string;
  osVersion: string;
  uptimeSec: number;
  cpuTempC: number | null;
  freeDiskBytes: number | null;
  wifiSignalDbm: number | null;
  currentScene: string | null;
  lastError: string | null;
};
type Device = {
  id: string;
  name: string;
  room: string | null;
  serialSuffix: string;
  paired: boolean;
  createdAt: Timestamp;
  lastSeenAt: Timestamp | null;
  offline: boolean;
  health: DeviceHealth | null;
  displaySettings: DeviceDisplaySettings;
};
type NewsSceneData = {
  articleId: string;
  storyId: string | null;
  headline: string;
  summary: string;
  summarySentences: { text: string; articleId: string }[];
  source: string;
  sourceName: string;
  time: Timestamp;
  imageUrl: string | null;
  shortUrl: string;
  importance: number;
};
type DisplayScene = {
  id: string;
  type: SceneType;
  durationSec: number;
  createdAt: Timestamp;
  expiresAt: Timestamp;
  majorUpdate: boolean;
  articleIds: string[];
  data: JSONValue;
};
type DeviceFeed = {
  deviceId: string;
  generation: number;
  planId: string;
  scenes: DisplayScene[];
  displaySettings: DeviceDisplaySettings;
  generatedAt: Timestamp;
  validUntil: Timestamp;
  ownerLeaseExpiresAt: Timestamp;
  available: boolean;
  updatedAt: Timestamp;
  stale: boolean;
};
```

Scene data is the corresponding existing response DTO: news uses NewsSceneData; weather uses WeatherResponse; electricity uses the complete v5 electricity response; markets uses MarketsResponse; world-event uses Event; baltic uses `{grid:GridResponse|null,interconnectors:InterconnectorsResponse|null,incidents:IncidentsResponse|null}`; transport uses `{stops:{id:string,name:string,departures:DeparturesResponse}[]}`; calendar uses CalendarResponse; digest uses DigestResponse; signals uses `{centralBanks:CentralBanksResponse|null,commodities:CommoditiesResponse|null,macro:MacroResponse|null}`. These names refer to the exact earlier endpoint shapes. No arbitrary client-selected HTML or executable scene content is accepted.

### Registration, pairing and ownership

- `POST /devices/register` `{hardwareSerial:string,appVersion?:string,osVersion?:string,screenSize?:ScreenSize,reset?:boolean}` → 201 `{deviceId:string,deviceToken:string}`. Generates a cryptographically random device token; only its keyed hash is stored. Serial identity is stored as a keyed hash plus a display suffix, not used as authentication. Anonymous re-registration of an existing serial is 409. An authenticated existing device may rotate credentials and clear its binding for factory reset; knowing the serial alone can never take over a device.
- `POST /devices/pairing-code` empty body, device bearer → `{code:string,qrUrl:string,expiresAt:Timestamp}`. Code is 3+3 unambiguous uppercase characters separated by a hyphen; expires in ten minutes, single use, at most one active code per device. The QR URL is PUBLIC_APP_URL + `/seo?code=...`; the configured public origin is validated and must be HTTPS in production. A paired device cannot create a fresh code until unpaired.
- `POST /devices/pair` `{code:string}` with a user session → `{device:Device}`. Claims an unexpired code atomically and links only an unpaired device. Invalid, expired or reused codes are 400 `PAIRING_CODE_INVALID`. Rate limits cover registration, code generation and code claims. Pair/unpair increments an ownership generation; stored feed/stream/learning data from an earlier generation is never exposed to a new/unpaired owner.
- `GET /devices/:id/status` device bearer or its owner → `{device:Device,owner:{displayName:string}|null,generation:number}`. An unpaired device returns owner null, default nonpersonal name/room/settings and no owner preferences or scenes.
- `GET /me/devices` → `{devices:Device[],updatedAt,stale:false}`. `PATCH /me/devices/:id` `{name?:string,room?:string|null}` → `{device:Device}`. `DELETE /me/devices/:id` → 204, unpairs rather than deleting the hardware identity; clears personal settings/plans, revokes old pairing codes/actions, and immediately tells an online device to return to pairing. Other owners receive 404.

### Settings, feeds and engagement

- `GET /devices/:id/display-settings` → DeviceDisplaySettings; the paired device or its owner. `PUT /devices/:id/display-settings` deep partial writable settings → the complete updated settings. Owner session required for remote edits; hardware registration/status does not grant account privileges. Portrait/0 degrees/720×1280/7-inch defaults target Touch Display 2. Brightness is 0–100, rotation is a right angle, scene durations are 5–600 seconds, playlist has no duplicate types, idle return is 5–3600 seconds. Smart order, idle 30, night 23:00–06:30 dim at 10%, day 80%, auto performance and burn-in protection are defaults. PUT atomically increments revision and publishes the change; the same-process stream target is delivery within two seconds. Full/lite are explicit choices; auto can choose lite from reported hardware conditions without changing the saved choice.
- `GET /devices/:id/feed` device bearer or owner → DeviceFeed. Paired ownership required, otherwise 403 `DEVICE_UNPAIRED`. A plan covers approximately thirty minutes and is cached by device, ownership generation, display revision and owner preferences revision. Only enabled/applicable scenes are included. Cold upstreams can yield a smaller cached/stale plan or available false; never fixture-filled scenes. Morning is 05:00–11:00 in the owner's timezone; weather/transport/digest/electricity get preference then. Evening is 17:00–23:00, emphasizing news and published tomorrow electricity. Fixed scene order honors the saved playlist.
- News ranking retains outlet importance/diversity and personal categories/mutes, then applies bounded learned category/source/keyword weights. Tap +1, first QR scan +3, show-less −4, swipe-away within 2 seconds −0.5; other swipes are neutral. Weights decay with a fourteen-day half-life, are clamped, are scoped to the owner, and are included in export/delete. News scenes reuse the current cached plan rather than reserving a different story on each poll. Actual `scene.shown` feedback records display history. The same cluster does not repeat for six hours unless it becomes breaking, gains at least two outlets or its importance increases by at least 20 points. Other devices have their own shown-history; learned interest belongs to the account.
- News summaries extract two or three actual RSS sentences when available; shorter source text remains shorter rather than padded with invented facts. Each sentence references its article. Images are fetched with timeouts, redirect/DNS/private-address checks, size/pixel limits and server-side WebP resizing; failures are null images. `GET /media/:key.webp` is a public cached binary image response, not JSON. `GET /s/:code` is a public 302 redirect to the original stored article URL and can record the first QR-interest signal for that link. These are explicit exceptions to JSON response bodies.
- `POST /devices/:id/events` `{events:{id:string,type:'scene.shown'|'tap'|'qr.scanned'|'show-less'|'swipe-away',sceneId:string,articleId?:string,durationMs?:number,occurredAt:Timestamp}[]}` → 202 `{accepted:number,duplicates:number}`. Device bearer required, max 100 events, bounded event age and idempotent event IDs. Server derives category/source/keywords from the referenced scene/article, not client-supplied weights. Unknown scenes/articles and foreign devices cannot modify another account's learning.

### Health, updates and actions

- `POST /devices/:id/heartbeat` DeviceHealth → `{serverTime:Timestamp,paired:boolean,generation:number,displayRevision:number,actions:{id:string,type:'reload'|'reboot'|'identify',createdAt:Timestamp,expiresAt:Timestamp}[]}`. Device bearer; normal interval sixty seconds. Invalid telemetry is 400. Offline means no heartbeat for >10 minutes; null never-seen timestamps are offline.
- `GET /admin/devices?cursor=&limit=50` → `{devices:Device[],nextCursor:string|null,updatedAt,stale:false}`, admin only, max 200. No device tokens, serial hashes, Wi-Fi passwords or user password hashes appear in the fleet table.
- `POST /devices/:id/actions` `{type:'reload'|'reboot'|'identify'}` → 201 `{action:{id:string,type,createdAt,expiresAt}}`; owner/admin session. Actions expire after five minutes. `GET /devices/:id/actions` → `{actions:DeviceAction[],updatedAt,stale:false}` for that device. `POST /devices/:id/actions/:actionId/ack` `{status:'completed'|'failed',error?:string}` → `{acknowledged:true}`; only its device may acknowledge, idempotently.
- `GET /devices/:id/update?version=semver&channel=stable|beta` → `{available:boolean,release:{id:string,version:string,channel:string,downloadUrl:string,sha256:string,sizeBytes:number,rollback:boolean}|null,updatedAt,stale:false}`. Device bearer only. Rollout selection is stable for device/release and respects a stored percentage; no configured release returns available false rather than a fake update. Rollback manifests explicitly select the previous version and checksum.
- `POST /admin/device-releases` `{version,channel,downloadUrl,sha256,sizeBytes,rolloutPercent,rollback?:boolean}` → 201 `{release:{id,version,channel,downloadUrl,sha256,sizeBytes,rolloutPercent,rollback,active,createdAt}}`; `GET /admin/device-releases` → `{releases:DeviceRelease[],updatedAt,stale:false}`; `PATCH /admin/device-releases/:id` `{rolloutPercent?:number,active?:boolean,rollback?:boolean}` → `{release:DeviceRelease}`. Admin only. URLs require HTTPS outside explicitly isolated development/testing, SHA-256 is mandatory, percentages are 0–100 and versions are validated. Rollback targets an actual separately registered bundle; the server does not invent a rollback artifact.

`/stream` accepts a device bearer as well as an account cookie. Device events are `device.paired` `{deviceId,generation,paired:true,updatedAt}`, `device.unpaired` `{deviceId,generation,paired:false,updatedAt}`, `device.settings` `{deviceId,generation,settings:DeviceDisplaySettings,updatedAt}` and `device.action` `{deviceId,generation,action:DeviceAction,updatedAt}`. Routing includes device ID and ownership generation for live delivery and replay. Unpair closes existing device streams after its reset notification. A reconnect cannot replay a previous owner's settings or scenes. Position batches remain opt-in by bbox; a thousand idle paired displays do not each trigger a global traffic fetch.

### Local Raspberry Pi agent contract (localhost:8787)

`GET /local/status` additionally returns `deviceId:string|null`, needed to address the registered display without exposing its remote credential. The local proxy forbids browser access to `/devices/register`; registration and credential rotation are agent-internal. Cached proxy responses keep their API shape, set stale true where supported, and carry offline/as-of headers; `/local/status` supplies the translated indicator. Hotspot provisioning runs on the separate AP interface at `192.168.88.1:8080`, with DNS/DHCP captive-portal metadata and the printed setup secret; it is not the privileged loopback service.

The agent binds loopback only, validates Host/Origin and requires a distinct local bearer token or httpOnly SameSite=Strict bootstrap cookie for API operations. It never gives the browser the remote device token. A normal local document request bootstraps the same-origin cookie. Backend/API origins and update-download hosts are configured, not derived from untrusted Host headers. The cached frontend build is supplied by the frontend owner; the agent serves it at `/ekraan` without editing application UI source.

- `GET /local/status` → `{online:boolean,lastSuccessAt:Timestamp|null,lastDataAt:Timestamp|null,offline:boolean,statusText_et:string,statusText_en:string,paired:boolean,update:JSONValue|null}`. Offline text includes the real cached time. The agent proxies permitted `/api/v1` calls with its remote device token. Only successful safe GETs are cached; transport/5xx failures can use the last valid cache, marked stale/offline with original data timestamp and `X-Hommik-Offline`/`X-Data-As-Of` headers. Auth/ownership failures never fall back to personal cache. Personal cache expires with the feed's owner lease, at most 24 hours, and is wiped on observed unpair/factory reset.
- `GET /local/wifi/scan` → `{networks:{ssid:string,signal:number,security:string,inUse:boolean}[],available:boolean}`; `POST /local/wifi/connect` `{ssid,password}` → `{connected:boolean,ssid:string}`; `GET /local/wifi/status` → `{connected:boolean,ssid:string|null,ip:string|null,signal:number|null}`; `DELETE /local/wifi/networks/:id` → 204. All NetworkManager commands use argument arrays, timeouts and secret-safe logging. Wi-Fi credentials are never sent to the cloud.
- `GET /local/brightness` → `{brightness:number,backend:'dsi'|'ddc'|'software',supported:boolean}`; `PUT /local/brightness` `{brightness:number}` → the same. DSI sysfs is preferred, HDMI DDC/CI next, explicit software-dimming state otherwise. Night behavior and burn-in state are exposed to the renderer rather than falsely claiming HDMI hardware support.
- `PUT /local/rotation` `{rotationDegrees:0|90|180|270}` → `{rotationDegrees,displayTransform:string,touchMatrix:number[],applied:boolean,rebootRequired:boolean}`. Generates the matching labwc/libinput matrix and wlr-randr transform together, persists both atomically and reconfigures labwc. It does not use xrandr/xinput. Unsupported runtime operations return applied false with rebootRequired true rather than claiming success.
- `GET /local/device-info` → `{serial:string,agentVersion:string,appVersion:string,osVersion:string,ip:string|null,uptimeSec:number,cpuTempC:number|null,screen:ScreenSize|null,touchAvailable:boolean}`. `POST /local/reboot` → 202 `{accepted:true}`; the response is sent before the fixed privileged reboot request.
- `POST /local/factory-reset/challenge` → `{challenge:string,notBefore:Timestamp,expiresAt:Timestamp,requiredHoldMs:number}`. `POST /local/factory-reset` `{challenge,heldMs:number}` → 202 `{reset:true}` only after the server-measured minimum hold interval, single use. Pairing/owner cache and saved Wi-Fi are wiped. Offline resets keep only a sealed pending-reset credential until the remote ownership can be cleared; they cannot continue serving the previous owner's data.
- `POST /local/heartbeat` `{touchResponsive:boolean,appVersion:string}` → `{accepted:true}`; renderer health is distinct from user inactivity. No Wi-Fi for two minutes plus a missing/unresponsive touch/renderer starts the separate limited provisioning hotspot. An idle healthy screen does not count as a broken touchscreen.
- `POST /local/update/check` empty body → `{available:boolean,release:JSONValue|null}`; `POST /local/update/install` `{releaseId:string}` → 202 `{accepted:true}`; `POST /local/update/healthy` `{version:string}` → `{confirmed:boolean}`. The agent downloads only a server-selected approved-host bundle, checks size/SHA-256 and safe archive paths, stages a versioned release and atomically switches its current symlink. An independent supervisor rolls back if that version is not confirmed healthy within two minutes; a crashing new agent cannot disable its own rollback watchdog.

The provisioning portal is a separate hotspot-bound service, not a public binding of the privileged agent. It permits Wi-Fi setup only, guarded by the printed per-device setup secret; it cannot expose an owner's scenes, tokens, local reboot or factory-reset APIs. Night brightness/rotation and remote actions use fixed capabilities, never arbitrary shell command strings.

### Device image and verification boundary

`/device/setup.sh` targets current Raspberry Pi OS Bookworm-or-newer with labwc/Wayland, checks supported OS/architecture and installs a locked autologin kiosk user, Chromium, NetworkManager integration, matching touch/display rotation, no blanking, constrained shortcuts, hardware watchdog, service restarts and 04:00 soft restart. Read-only overlay root requires a separately mounted writable data partition; setup refuses to format an existing disk implicitly. Image-build configuration provisions that partition reproducibly. SSH is off in production; an explicit documented maintenance mode enables it. OTA agent/frontend bundles live on the writable partition and do not silently remount system root writable.

Pi commands and flags are linked to current official Raspberry Pi/labwc/NetworkManager/systemd documentation. Windows CI can verify configuration generation, command construction, loopback/token protection, offline caches, safe OTA staging/rollback and backend behavior; it cannot establish that an actual Pi 5 GPU/touchscreen/watchdog has been tested. Hardware acceptance scripts and the report identify this limitation explicitly. Load tests measure 1,000 authenticated display streams with delivery/ownership checks and report the host, latency and resource limits; no production fixture fleet is created.

---

# Hommik API contract v6

## v6: once-only onboarding, versioned preferences and account lifecycle

This revision is documented before its fixtures and implementation. It builds on v5; base URL is `/api/v1`. A login never re-enters onboarding. All nullable fields below are returned explicitly, unless an input is described as partial. Every preferences document has server defaults; clients do not need to guess missing settings.

```ts
type PanelId =
  | "news"
  | "weather"
  | "electricity"
  | "markets"
  | "currency"
  | "map"
  | "baltic"
  | "signals"
  | "transport"
  | "digest";
type OnboardingStatus = "pending" | "in_progress" | "completed" | "skipped";
type StepId =
  | "location"
  | "features"
  | "news"
  | "energy"
  | "markets"
  | "map"
  | "transport"
  | "notifications"
  | "display";
type PreferencesDocument = {
  version: 6;
  location: {
    cityId: string;
    lat: number;
    lon: number;
    timezone: string;
    useGeolocation: boolean;
  };
  features: { enabled: PanelId[]; hidden: PanelId[] };
  news: {
    regionBalance: number;
    categories: string[];
    sources: string[];
    languages: ("et" | "en")[];
    mutedKeywords: string[];
    mutedSources: string[];
    mutedCategories: string[];
  };
  energy: EnergySettings & { paysForElectricity: boolean };
  markets: {
    watchlist: string[];
    presets: string[];
    showCrypto: boolean;
    showCommodities: boolean;
    baseCurrency: string;
  };
  map: {
    layers: LayerId[];
    regionsOfInterest: string[];
    defaultView: { bbox: BBox; zoom: number };
  };
  transport: { favouriteStops: string[] };
  notifications: {
    electricityBelowCents: number | null;
    electricityAboveCents: number | null;
    breakingMinImportance: number | null;
    quietHours: { from: string; to: string };
    digest: {
      enabled: boolean;
      time: string;
      channel: "email" | "push" | "in-app";
    };
  };
  display: {
    language: "et" | "en";
    theme: "light" | "dark" | "system";
    density: "compact" | "comfortable";
    reducedMotion: "system" | "on" | "off";
    narrationVoice: string | null;
  };
  readingHistoryEnabled: boolean;
  digestEmailEnabled: boolean;
  city: City;
  sources: string[];
  topics: string[];
  watchlist: string[];
  layout: PanelId[];
  language: "et" | "en";
};
type User = {
  id: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
  onboardingStatus: OnboardingStatus;
  onboardingCompletedAt: Timestamp | null;
  onboardingSkippedAt: Timestamp | null;
};
type OnboardingState = {
  status: OnboardingStatus;
  currentStep: StepId | null;
  completedSteps: StepId[];
  skippedSteps: StepId[];
  shouldPrompt: boolean;
  guestSessionId: string | null;
};
```

The sectioned document is canonical. Top-level city/sources/topics/watchlist/layout/language and the two existing reading/digest flags are compatibility projections; clients must not treat them as independent settings. `/me/preferences` returns this document; PUT accepts a deep partial sectioned document or the previous flat patch and atomically updates the canonical document and legacy projections. Unknown fields, duplicate panels/sources and enabled/hidden overlap are 400. Version 6 is the preferences schema version even when the API contract later advances. The old relational preference fields are migrated, not discarded. Accounts existing before the migration become onboarding-completed and never receive a new onboarding prompt.

Defaults: canonical Tallinn/Europe-Tallinn location with geolocation off; news, weather, electricity and currency panels enabled; balanced 50/50 Estonia/world news, all active sources, et/en languages, no mutes; v5 energy defaults with paysForElectricity true; empty watchlist for new registrations, no market presets, crypto/commodities off, EUR base; news-events/earthquakes/natural map layers and Baltic preset; no favourite stops; price/breaking notifications off, quiet hours 23:00–07:00, in-app digest disabled at 07:00; Estonian/system/comfortable/system display preferences and no selected voice. Dates/times use validated IANA zones and HH:mm strings. Coordinates are normalized to the selected canonical city unless useGeolocation is true; `/cities/nearest` never persists the raw query coordinates.

### Auth and guest lifecycle

- `POST /auth/register` `{email,password,displayName,guestSessionId?:string}` → 201 `{user:User,redirectTo:'/alusta'|'/'}`. New accounts are pending with a one-use onboarding invitation. Exception: a completed/skipped guest session transfers its final status and goes directly to `/` so onboarding is not repeated. Passwords require at least 10 characters, at most 72 UTF-8 bytes, a zxcvbn strength score of at least 3 and rejection by the bundled common-password dictionary. Rate limiting remains enabled.
- `POST /auth/login` `{email,password,guestSessionId?:string}` → `{user:User,redirectTo:'/'}` **always**. Login accepts existing valid passwords without imposing the new-registration strength test. `GET /auth/me` → the same shape with redirectTo `/` always. An abandoned in-progress or pending status never produces a login redirect or popup.
- `POST /auth/verify-email` `{token:string}` → `{user:User,verified:true}`. `POST /auth/resend-verification` `{email:string}` → 202 `{accepted:true}` for both existing/absent accounts. One-use hashed tokens expire after 24 hours; SMTP sends the link when configured, development-only logging otherwise. Unverified users retain application access; email digests require verified email.
- `POST /auth/forgot` `{email:string}` → 202 `{accepted:true}` without disclosing account existence. `POST /auth/reset` `{token:string,password:string}` → `{reset:true}`; hashed reset tokens expire after 30 minutes, are consumed atomically and revoke existing sessions/private streams. Reset passwords obey the registration strength rules.
- Guests use a random anonymous session token in an httpOnly SameSite=Lax cookie. GET onboarding creates it only when needed. `guestSessionId` is the opaque possession token, not a sequential database ID; expiry and prior consumption are checked. Registration/login merges it at most once and rotates/deletes the guest session. A new account inherits guest choices. For existing accounts, account scalar values win; collection values preserve account order and append nonconflicting guest values; mutually exclusive panel selections honor the account. Guest completion never resets an account's final onboarding status or causes a second forced flow.
- `GET /me/export` → `{exportedAt:Timestamp,user:User,preferences:PreferencesDocument,savedArticles:Article[],history:JSONValue[],holdings:JSONValue[],alerts:JSONValue[],notifications:JSONValue[],engagement:JSONValue[],devices:JSONValue[]}`. Requires a cookie-authenticated account; tokens/password hashes are excluded.
- `DELETE /me` `{password:string}` → 204; verifies the password, deletes personal data/sessions/tokens/ranking caches and clears the cookie. Paired devices are unpaired and their private cached feeds/learning data are removed. A device token alone cannot export/delete an account.

### Onboarding endpoints

The nine supported steps include transport as a conditional section in addition to the eight explicitly named screen steps. This makes its feature-skipping rule executable without inventing a separate account-creation step.

- `GET /onboarding` → `OnboardingState`. For the freshly registered session or a guest's first opening, shouldPrompt is true once; reading the state consumes that invitation. Later login sessions have shouldPrompt false regardless of saved status. A completed/skipped account always has currentStep null and shouldPrompt false. Guests receive their session token so it can be passed explicitly during auth; the cookie remains the normal transport.
- `PUT /onboarding/steps/:stepId` `{data:object}` → `{preferences:PreferencesDocument,onboarding:OnboardingState,nextStep:StepId|null}`. Only that section is validated/merged; changes save immediately. Pending becomes in_progress. Final statuses remain final, so these requests become ordinary settings edits. Disabled electricity/markets/map/transport panels make their corresponding step not applicable and record it as skipped. Explicitly navigating settings is allowed after abandonment; login does not navigate there automatically.
- `POST /onboarding/complete` empty body → `{preferences:PreferencesDocument,onboarding:OnboardingState,redirectTo:'/'}`. All document defaults/sections are valid before marking completed; repeat completion is idempotent and never resets an earlier final status.
- `POST /onboarding/skip` empty body → the same shape, final skipped status. Completed cannot become skipped and skipped cannot become pending/in_progress/completed through a forced flow. Existing choices survive skipping.
- `POST /onboarding/preview` `{preferences:DeepPartial<PreferencesDocument>}` → `{news:{items:Article[],available:boolean},weather:JSONValue|null,electricity:FinalSlot|null,markets:JSONValue|null,enabled:PanelId[],updatedAt,stale:boolean,cacheOnly:true}`. It validates a draft over server defaults/current preferences, does not save it, and reads only available real cached/stored data; no upstream request is made in this hot path. Up to five ranked news items respect sources/languages/categories/balance/mutes. Empty/uncached sections are null/unavailable, not fixtures. The latency target is under 300 ms on a warmed server.

News and price preferences are used by public account data routes, owned notifications and display feeds. Notification thresholds create managed rules; quiet hours suppress outbound delivery rather than losing the stored inbox notification. Digest schedules use the saved location timezone and requested channel; email additionally requires verification.

### Localised catalogs (public; metadata includes updatedAt/stale)

- `GET /catalog/features` → `{features:{id:PanelId,name_et:string,name_en:string,description_et:string,description_en:string,requirements:string[],sample:JSONValue|null}[],updatedAt,stale}`. Samples come from actual stored data; absent samples remain null.
- `GET /catalog/news` → `{categories:{id,name_et,name_en}[],sources:{id,name,region:'ee'|'world',language:'et'|'en'|'ru',initials:string,logoUrl:string|null,articlesPerDay:number}[],suggestedMutedTopics:{keyword:string,count:number}[],updatedAt,stale}`. Suggestions describe recent observed frequency and do not silently mute anything.
- `GET /catalog/markets/presets` → `{presets:{id:string,name_et:string,name_en:string,symbols:string[]}[],updatedAt,stale:false}`. Includes Tallinn, Baltic, US technology, European large caps, indices, crypto and commodities; symbols match the instrument catalog.
- `GET /catalog/energy` → `{operators:{id:string,name:string,billHint_et:string,billHint_en:string,packages:NetworkTariff[]}[],components:TariffComponent[],updatedAt,stale}`. Price periods and day/night/peak rules are explicit; no guessed package prices are supplied.
- `GET /catalog/map` → `{layers:Layer[],presets:MapPreset[],updatedAt,stale}`; MapPreset is the v5 preset element.
- `GET /cities/nearest?lat=&lon=` → `{city:City,timezone:string,distanceKm:number,updatedAt,stale:false}`. Finite coordinates and geographic bounds are validated; distance is great-circle distance to a supported city, not a claim that the input point is inside its municipality. Raw coordinates are not written to preferences or query logs.

All endpoints have mock fixtures. Tests cover each terminal/abandoned/legacy login case, step isolation/skipping/resume, guest ownership and one-time merge, preference migration, reset/verification token reuse, export/delete ownership and filtered cache-only preview timing.

---

# Hommik API contract v5

## v5: final electricity prices and global viewports

Verified 30 Nov/1 Dec 2026: The Hindu World, CNA, AllAfrica, Buenos Aires Times, ABC Australia and MercoPress RSS returned HTTP 200 with current articles (verification record: `backend/verification/v5-feed-verification.json`). Their original publishers retain headline/summary/image rights; retain source names and original links, and do not infer a blanket republication license from public RSS access. NHK World's suggested English path returned 404; the Japanese feed was months old and outside the supported language catalog, so CNA/The Hindu supply current Asian coverage instead. Vessel flag administration uses the [ITU MID allocation table](https://www.itu.int/gladapp/Allocation/MIDs), imported as factual reference; unmatched administrations remain null. Chokepoint polygons are schematic monitoring windows based on named geography in the [U.S. EIA chokepoint reference](https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints), not navigation boundaries. Existing regional providers retain their actual documented coverage while the API accepts global viewports.

The live comparison also checked [Elektrikell](https://www.elektrikell.ee/). Its explanation excludes network fees/excise and its UI has no network-package selector. Its spot-plus-VAT figures can be compared with the legacy spot aliases; it cannot establish a same-package final-bill match. Hommik's additional fees are checked against operator/EMTA/Elering sources independently. The final-price hand calculations and that limitation are recorded in the verification report.

Network fuse selection uses `fuseAmps:0` exclusively for Elektrilevi's published apartment/shared-connection fee (allocated main fuse ≤16 A); positive values select the next published fuse band. Unsupported commercial demand-based packages are excluded. Imatra's low-consumption minimum invoice is disclosed in its catalog hint and is not represented as a recurring fixed charge or included in this estimate. Estimates explicitly exclude such minimum-invoice adjustments. Tariff seed provenance is recorded in `backend/prisma/data/tariff-sources.json`; the current EMTA rate table and October 2026 ministry breakdown take precedence over a superseded announcement of a planned May excise increase.

This revision is documented before implementation. Base URL is still `/api/v1`; errors and freshness metadata retain the previous conventions. Rates below are selected from dated database rows, never numeric constants in pricing logic. Dates are half-open `[validFrom,validTo)` and interpreted by the electricity slot instant; operator clock rules use their named IANA time zone, including DST and Estonian public holidays. Missing mandatory tariffs return 503 `TARIFF_UNAVAILABLE` and a contextual server warning, rather than a made-up final price.

```ts
type EnergySettings = {
  operator: string;
  package: string;
  fuseAmps: number;
  phaseCount: 1 | 3;
  contract: "spot" | "fixed";
  sellerMarginCentsKwh: number;
  fixedPriceCentsKwh: number | null;
  monthlyConsumptionKwh: number | null;
  showVat: true;
};
type TariffComponent = {
  id: string;
  code: "renewable" | "supplySecurity" | "balancing" | "excise" | "vat";
  name_et: string;
  name_en: string;
  unit: "c/kWh" | "€/month" | "%";
  valueExVat: number;
  validFrom: Timestamp;
  validTo: Timestamp | null;
  sourceUrl: string;
};
type NetworkRule = {
  months: number[];
  weekdays: number[];
  from: string;
  to: string;
  clock: "local" | "standard";
  holidays: boolean;
};
type NetworkTariff = {
  id: string;
  operator: string;
  operatorName: string;
  package: string;
  packageName: string;
  dayRate: number;
  nightRate: number;
  peakRate: number | null;
  weekendPeakRate: number | null;
  monthlyFee: {
    phaseCount: 1 | 3;
    fromAmps: number;
    toAmps: number;
    fixedEur: number;
    perAmpEur: number;
  }[];
  rules: {
    timezone: string;
    day: NetworkRule[];
    peak: NetworkRule[];
    weekendPeak: NetworkRule[];
  };
  validFrom: Timestamp;
  validTo: Timestamp | null;
  sourceUrl: string;
  approvedSourceUrl: string;
};
type PriceBreakdown = {
  energy: number;
  sellerMargin: number;
  network: number;
  renewable: number;
  supplySecurity: number;
  balancing: number;
  excise: number;
  vat: number;
};
type FinalSlot = {
  from: Timestamp;
  to: Timestamp;
  spotCentsKwh: number;
  breakdown: PriceBreakdown;
  finalCentsKwh: number;
  networkPeriod: "day" | "night";
  networkBand: "day" | "night" | "peak" | "weekend-peak";
  price: number;
  priceEurMwh: number;
  priceCentsKwh: number;
  priceCentsKwhWithVat: number;
};
```

All energy-setting prices and network rates are **excluding VAT**, in cents/kWh. `phaseCount` is explicit because fuse-based monthly charges can differ for one- and three-phase connections; default is 3. Default guest/account settings: Elektrilevi `elektrilevi`, package `vork-2`, 25 A, spot, zero seller margin, no fixed price or assumed monthly consumption, VAT shown. A fixed contract requires `fixedPriceCentsKwh`. The VAT row uses unit `%` and `valueExVat` as percentage points; the extra unit is necessary to represent a tax rate correctly. Other component rows use `c/kWh`. No business exemptions, solar netting or seller monthly subscriptions are implied.

- `GET /me/energy-settings` → `EnergySettings` (requires login).
- `PUT /me/energy-settings` partial `EnergySettings` → the updated complete settings; requires login. Unknown/inactive operator/package/fuse combinations are 400, invalid fixed-price settings 400. Account settings are the source for electricity REST, previews, alerts and paired displays.
- `GET /electricity/tariffs?at=ISO8601` → `{components:TariffComponent[],networks:NetworkTariff[],updatedAt,stale:false}`; default now, public reference catalog.
- `POST /admin/tariffs/components` → 201 `{component:TariffComponent}`. Body is the component without `id`, plus optional `supersedePrevious:boolean=false`. Admin only; overlapping periods are 409. Superseding atomically closes the immediately preceding row at the new start.
- `POST /admin/tariffs/network` → 201 `{tariff:NetworkTariff}`. Body is the network tariff without `id`, plus the same superseding option. Admin only; rules, effective dates, rates and source URLs are validated. Historical rows are retained.
- `GET /electricity?day=today|tomorrow` retains `{area:'ee',unit:'EUR/MWh',resolutionMinutes,vatRate,current,prices,hourlyAverage,cheapestWindow,available,updatedAt,stale}`; current/prices/hourlyAverage are now `FinalSlot` values. It adds `energySettings:EnergySettings` and `monthlyFixedCosts:{networkExVatEur:number,vatEur:number,totalEur:number}` for the selected package/fuse at the selected day. VAT is applied once to the sum of all seven ex-VAT variable components, including negative energy. Monthly network charges are shown separately and never silently divided into the slot price. `networkBand` exposes peak exceptions; a weekend peak can have `networkPeriod:'night'` but a separately priced band.
- `cheapestWindow` keeps its previous fields and adds `{avgFinalCentsKwh:number,avgBreakdown:PriceBreakdown}`. Selection uses duration-weighted **final** prices over consecutive slots. Its legacy spot-price aliases still describe the exchange price in the chosen window, and never mean a second VAT addition to `avgFinalCentsKwh`. `/electricity/window` uses the same selection and adds those two fields to its existing response.
- Legacy slot aliases remain exchange-only: `price`/`priceEurMwh` are EUR/MWh; `priceCentsKwh` is spot ex-VAT; `priceCentsKwhWithVat` is spot with that slot's VAT. Applications must use `finalCentsKwh` for the payable variable price. Fixed contracts use the configured fixed ex-VAT energy component while retaining the real market reference in `spotCentsKwh`.
- `GET /electricity/monthly-estimate?month=YYYY-MM` → `{month:string,consumptionKwh:number,estimated:true,assumptions:string[],spotReference:{from:Timestamp,to:Timestamp,avgSpotCentsKwh:number,observedSlots:number},breakdownEur:PriceBreakdown,networkFixedExVatEur:number,networkFixedVatEur:number,totalEur:number,updatedAt,stale}`. Login is optional; a configured monthly consumption is required, otherwise 400 `CONSUMPTION_REQUIRED`. Consumption is assumed uniform over actual local calendar durations, not an invented meter profile. Observed real spot history supplies an explicitly labeled reference for unobserved slots; this is an estimate, never a forecast or actual invoice. Variable VAT is in `breakdownEur.vat`; fixed VAT is separate. Sum rounding happens at invoice-category boundaries, not at every intermediate kWh component.

The seed stores verified official 2026 fee and operator price-list facts with source URLs and verification evidence. Conflicting dated publications must be reconciled against the current EMTA rate table/law; an older announcement is not sufficient to impose a later tax increase. New rates can begin mid-year. The electrician/household comparison report includes at least five independently calculated slots, including weekend, negative-price and DST cases, and records the exact Elektrikell comparison or its availability limitations.

### Global traffic and map rendering

All Baltic-only viewport restrictions are removed. A missing bbox means `[-180,-90,180,90]`; positive-area WGS84 boxes and existing date-range rules remain. Queries crossing the antimeridian use two boxes. Source coverage is disclosed: accepting a global bbox does not fabricate detections in uncovered areas or turn regional infrastructure references into surveyed global assets.

- `GET /layers/:id?bbox=&zoom=&from=&to=&limit=` retains `GeoCollection`, adding `rendering:{zoom:number,mode:'grid'|'features',cellSizeDegrees:number|null,pointCount:number}`. Zoom is 0–22, default 2. At zoom <5, point traffic is returned as grid-cell polygon features with `properties.data={aggregate:true,count:number,dominantType:string,types:Record<string,number>,cell:BBox}`. Cell IDs are stable for layer/zoom/grid coordinates. At zoom ≥5, individual features are capped at 5,000, ordered by severity, most recent observation, then ID. Truncation remains explicit. Low-zoom snapshots are cached in memory and published atomically so a world view never serializes tens of thousands of raw positions.
- Ships subscribe to the global AISStream bbox. In memory, one position per MMSI is retained, including `{mmsi,name,shipType,flag:string|null,speedKnots,heading:number|null,course:number|null}`. Flag derives from a cited MID registry when available and is null otherwise. Positions silent for >60 minutes are purged; persistent snapshots run every five minutes. Coordinate-free chokepoint/hour presence supports seven-day statistics. Receiver coverage remains incomplete and the free server key is never sent to clients.
- Flights use OpenSky global state vectors, cache 60 seconds and expose the source observation time. `OPENSKY_CLIENT_ID`/`OPENSKY_CLIENT_SECRET` enable current OAuth client credentials; legacy passwords are not treated as an entitlement. Daily credits, Retry-After and source quotas override cache expiry. **OpenSky's current operational terms require a written license for a live product**: `OPENSKY_LICENSED=true` records that configuration. Without it, the adapter is unavailable with `LICENSE_REQUIRED`, not silently enabled or replaced with fixtures. [Official terms](https://opensky-network.org/about/terms-of-use), [API documentation](https://openskynetwork.github.io/opensky-api/rest.html).
- `/stream?bbox=&zoom=` adds viewport-limited `positions.updated` messages, at most one batch per second per connection. Payload `{layer:'ships'|'flights',collection:GeoCollection,reset:boolean,updatedAt,stale}`. Positions are volatile snapshots: on reconnect, a fresh reset snapshot is sent for the current viewport; durable news/price/alert replay still follows Last-Event-ID. A stream without bbox does not subscribe to high-volume position batches. Public position data never includes another user's alerts.
- `GET /presets` → `{presets:{id:'baltic'|'europe'|'middle-east'|'east-asia'|'americas'|'world',name_et:string,name_en:string,bbox:BBox,zoom:number}[],updatedAt,stale:false}`.
- `GET /chokepoints` → `{chokepoints:{id:string,name_et:string,name_en:string,geometry:Geometry,currentVesselCount:number,average7d:number|null,observedHours:number,complete7d:boolean,updatedAt:Timestamp}[],available:boolean,updatedAt,stale}`. Suez, Panama, Hormuz, Malacca, Bab-el-Mandeb, Bosporus, Danish straits and Gulf of Finland use cited schematic geographic polygons. The average is computed from actual retained hourly snapshots; missing history stays null/incomplete, not a fictional seven-day average.
- News-source coverage expands with verified Asia/Africa/Latin America/Oceania feeds. Existing outlet deduplication, geotagging and personal filters still apply. Dead/restricted feeds are replaced with a verified publisher feed and attribution is retained in the source catalog.

Global scene/load tests exercise at least 50,000 synthetic traffic positions **only in isolated test/mock paths**, validate aggregation/bbox caps and measure warmed world-zoom HTTP latency against the 300 ms target. Production warm-up, source availability and test-machine characteristics are recorded separately.

---

# Hommik API contract v4

## v4: map layers, Baltic Sea, countries, signals, rules and history

This section is written before endpoint implementation. Base URL remains `/api/v1`. Existing v3 endpoints remain supported, with the explicit extensions below. JSON numbers are unformatted; timestamps are ISO 8601 UTC. Errors remain `{error:{code:string,message:string}}`. A missing key, an unavailable provider or an unverified observation never produces fixture data in real mode. Optional unavailable sources return a valid empty/null result with `available:false`; cached real observations may be returned with `stale:true`. Empty successful feeds are available, not errors. Mock mode supplies all endpoints without network access.

### Geographic types, filters and layer API

`LayerId = 'earthquakes'|'natural'|'disasters'|'wildfires'|'news-events'|'conflict'|'weather-alerts'|'flights'|'ships'|'cables'|'energy'`.

`BBox=[west,south,east,north]`, WGS84 longitude/latitude, finite numbers, -180≤west<east≤180 and -90≤south<north≤90. Antimeridian-crossing boxes require two requests. Query encoding is `bbox=west,south,east,north`. `from`/`to` accept timestamps or dates (dates mean UTC midnight); intervals are `[from,to)`, maximum 366 days. Default is the last 24 hours; static/ongoing features overlap that interval. `from>=to` is 400. Historical queries read retained observations, not an assertion that a complete upstream archive has been imported. Layer geometry filtering uses intersecting geometry bounding boxes. Coordinates use `[lon,lat]`, never `[lat,lon]`.

```ts
type Geometry =
  | { type: "Point"; coordinates: [number, number] }
  | { type: "MultiPoint" | "LineString"; coordinates: [number, number][] }
  | { type: "MultiLineString" | "Polygon"; coordinates: [number, number][][] }
  | { type: "MultiPolygon"; coordinates: [number, number][][][] };
type GeoFeature = {
  type: "Feature";
  id: string;
  geometry: Geometry;
  properties: {
    id: string;
    layer: LayerId;
    title: string;
    severity: number;
    startedAt: Timestamp;
    updatedAt: Timestamp;
    source: string;
    sourceUrl: string;
    data: Record<string, JSONValue>;
  };
};
type GeoCollection = {
  type: "FeatureCollection";
  features: GeoFeature[];
  bbox?: BBox;
  layer: LayerId | null;
  query: { bbox: BBox | null; from: Timestamp; to: Timestamp };
  total: number;
  limit: number;
  truncated: boolean;
  coverage: { earliest: Timestamp | null; latest: Timestamp | null };
  available: boolean;
  attribution: string;
  updatedAt: Timestamp;
  stale: boolean;
};
type Layer = {
  id: LayerId;
  name_et: string;
  name_en: string;
  category: string;
  updateInterval: number;
  attribution: string;
  available: boolean;
  sourceIds: string[];
};
```

`JSONValue` is JSON null/boolean/number/string/array/object. Common feature metadata lives in GeoJSON `properties` so map renderers retain it; provider-specific properties are `properties.data`. GeoJSON `bbox`, when present, encloses the returned geometries and may have zero width/height for a point; query boxes require positive width/height. Severity is an application display score, not an official warning scale. Polygon rings are closed. Point collections use two-dimensional coordinates.

- `GET /layers` → `{layers:Layer[],updatedAt,stale}`. `updateInterval` is seconds; zero means a static reference layer. Availability reflects configuration and the latest source attempt. Cached/history features may remain readable while a layer is unavailable.
- `GET /layers/:id?bbox=&from=&to=&limit=1000` → `GeoCollection`; limit 1–5000, deterministic severity/time/id order, `truncated` explicitly marks a limited result. Unknown layer: 404 `LAYER_NOT_FOUND`.
- Flights require a bbox wholly inside `[14,53,32,66]`; missing/oversized boxes return 400 `FLIGHT_BBOX_REQUIRED`/`BBOX_TOO_LARGE` before any external call. Responses cache 30 seconds. The free replacement provider has a 500-request/day anonymous budget: a persisted shared daily budget and minimum 180-second refresh interval take precedence over cache expiry. Cached observations disclose age and staleness; no global aircraft download. A free higher-quota key can be configured explicitly.
- Ships cover the Baltic bbox `[9,53,32,66]` only. Default reads return the latest position per vessel. Positions older than 30 minutes are excluded and purged; ship position history is deliberately limited to that retention. Distinct-vessel/type presence records, without position tracks, last 25 hours for traffic statistics. Flights retain sampled observations for 24 hours. Other dynamic history starts when ingestion starts.
- Conflict features are **country/day aggregates**, rendered as country polygons/multipolygons, never individual incident pins. `data` includes `{iso2,date,eventCount,topHeadlines:{title:string|null,url:string,articleId:string|null}[],sampled:true}`. GDELT counts are machine-coded observed reports from collected export files, not verified incident/casualty totals. Missing RSS headline matches remain null; headlines are not invented from URLs.
- Cables include Estlink 1/2, Balticconnector, EE–FI telecom connections and landing regions. Energy includes Baltic plants, substations and power interconnectors. Static routes are explicitly schematic connections between referenced terminal regions (`data.geometryAccuracy:'schematic-regional-marker'`), not surveyed cable tracks or navigation data. Where a precise site coordinate was not verified, substation and plant markers use a clearly labeled town region. `startedAt='1970-01-01T00:00:00Z'` is a timeless-reference sentinel, not a construction date. No paid TeleGeography geometry is copied.
- Severity mappings: USGS `clamp(magnitude×12.5,0,100)`; GDACS green/orange/red = 25/60/90; CAP minor/moderate/severe/extreme = 25/50/75/100. EONET uses category weights; FIRMS uses fire radiative power and clustered detection count. These are documented heuristic display scores. Ships/static assets default to zero; news uses existing event importance.
- The `natural` layer prefers NASA EONET and its cached real observations. During NASA outages with no cached EONET data, GDACS storm/flood/volcano/wildfire/drought alerts provide a free, explicitly credited fallback (`properties.source='gdacs'`, `data.fallbackFor='eonet'`). NASA's source health remains unavailable. GDELT can publish a manifest before its export is reachable; ingestion checks at most eight preceding 15-minute exports and records the actual file and observation time.

### Baltic Sea

- `GET /baltic/interconnectors` → `{interconnectors:{id:'estlink-1'|'estlink-2'|'ee-lv',name,from:'EE',to:'FI'|'LV',flowMw:number|null,nominalCapacityMw:number|null,capacityExportMw:number|null,capacityImportMw:number|null,status:'normal'|'reduced'|'outage'|null,statusBasis:string,observedAt:Timestamp|null,available:boolean}[],source:string,sourceUrl:string,available:boolean,updatedAt,stale}`. Positive flow is export from Estonia; negative is import. Per-cable measured Estlink flows come from Elering, not an allocation of the aggregate. Border capacities are not silently divided between cables. Unknown per-link capacity/status stays null; zero flow alone never establishes an outage. Status is inferred only from an identified capacity/outage observation, with `statusBasis` explaining its scope.
- `GET /baltic/grid` → `{country:'EE',observedAt:Timestamp|null,productionMw:number|null,consumptionMw:number|null,importMw:number|null,exportMw:number|null,systemBalanceMw:number|null,mix:{id,name_et,name_en,mw:number,derived:boolean}[],source,sourceUrl,available,updatedAt,stale}`. Mix includes only observed categories and labeled arithmetic residuals, not invented fuel breakdowns. Border exchange and grid balance may have different observation times; `observedAt` is the system observation time.
- `GET /baltic/incidents` → `{incidents:{id,title,assetIds:string[],startedAt:Timestamp,endedAt:Timestamp|null,severity:number,status:'historical'|'reported',source,sourceUrl,articleIds:string[],location:{name,lat,lon}|null}[],available,updatedAt,stale}`. Historical seed entries have cited factual sources. News matches need asset-name/context matches and incident language; they are reports, not independent confirmation or attribution of responsibility.
- `GET /baltic/ships` → `{area:'gulf-of-finland',from:Timestamp,to:Timestamp,totalVessels:number,byType:{code:number|null,name_et,name_en,count:number}[],coverageStartedAt:Timestamp|null,complete24h:boolean,available,updatedAt,stale}`. Counts distinct vessels observed inside `[22,59,31,61]` in the last 24 hours. Unknown vessel types are explicit. `complete24h:false` covers startup, gaps and missing keys; zero observations are not claimed to prove no vessels.

### Country pages

```ts
type SectionMeta = { available: boolean; updatedAt: Timestamp; stale: boolean };
type Indicator = {
  id: string;
  name: string;
  unit: string;
  values: { year: number; value: number | null }[];
};
type CountryPage = {
  iso2: string;
  name_et: string;
  name_en: string;
  profile: {
    capital: string | null;
    population: number | null;
    populationYear: number | null;
    currencies: { code: string; name: string | null }[];
    languages: string[];
    flagSvgUrl: string | null;
    lat: number;
    lon: number;
    source: string;
    sourceUrl: string;
  } & SectionMeta;
  indicators: {
    items: Indicator[];
    source: string;
    sourceUrl: string;
  } & SectionMeta;
  exchangeRate: {
    base: "EUR";
    code: string | null;
    rate: number | null;
    date: Date | null;
    source: string;
  } & SectionMeta;
  weather: {
    capital: string | null;
    tempC: number | null;
    windMs: number | null;
    code: number | null;
    description_et: string | null;
    description_en: string | null;
    observedAt: Timestamp | null;
    source: string;
  } & SectionMeta;
  events: Event[];
  layers: GeoCollection;
  estonia: {
    trade: {
      year: number | null;
      exportsEur: number | null;
      importsEur: number | null;
      source: string;
      sourceUrl: string;
    } & SectionMeta;
    travelAdvisory: {
      exists: boolean | null;
      title: string | null;
      url: string | null;
      source: string;
    } & SectionMeta;
  };
  available: boolean;
  updatedAt: Timestamp;
  stale: boolean;
};
```

- `GET /countries/:iso2` → `CountryPage`; case insensitive ISO2, 404 `COUNTRY_NOT_FOUND` when unknown. Includes up to ten top events and 100 active retained layer features associated with that country. Source-provided country tags take precedence; otherwise simplified Natural Earth boundaries assign point/geometry countries. This is not a precise cadastral/coastline test. Stable profile, World Bank indicators, trade and advisory metadata cache 24h; capital weather caches 15m and events/layers are composed from current stored observations. World Bank series are GDP (current USD), real GDP growth %, CPI inflation % and unemployment %, latest five available years with nulls retained. Population uses World Bank's latest available value. EUR identity is 1; unsupported ECB currencies return null. Trade with Estonia is not applicable to Estonia itself and returns unavailable/null without an upstream failure. Advisory presence is not a risk rating and an unavailable source yields `exists:null`.
- `GET /countries/:iso2/timeline?from=&to=&limit=100` → `{iso2,from:Timestamp,to:Timestamp,events:Event[],news:Article[],truncated:boolean,available,updatedAt,stale}`; limit 1–500 per list. Uses event start/publication timestamps and stored country tags, descending time/id, not current-ranking pagination. Historical scope follows the shared range rules.

### Signals

- `GET /signals/central-banks` → `{banks:{id:'ecb'|'fed'|'boe',name:string,rates:{id:string,name:string,ratePct:number,from:Date|null}[],nextMeeting:Date|null,meetingSourceUrl:string,available,source:string,sourceUrl:string,updatedAt,stale}[],available,updatedAt,stale}`. Fed target lower/upper bounds remain a range. Rate from is the date of the source row: a daily observation date for ECB and a listed change date for Fed/BoE; it is not a fabricated ECB policy-change date. Meeting dates come from published official calendars; missing/unparseable dates are null, never projected from a meeting cadence. Cache six hours.
- `GET /signals/commodities` → `{items:{id:'brent'|'ttf'|'gold'|'wheat',symbol,name_et,name_en,price:number|null,currency,unit,changePct:number|null,observedAt:Timestamp|null,available,source,sourceUrl,attribution,updatedAt,stale}[],available,updatedAt,stale}`. Free chart observations for Brent, Dutch TTF, gold and wheat **futures**, with currency/units and exchange quote time; not an assertion of physical spot prices. Cache five minutes.
- `GET /signals/predictions` → `{markets:{id:string,provider:'polymarket'|'manifold',title:string,probability:number,change7d:number|null,observedAt:Timestamp}[],informationalOnly:true,attribution:string,available,updatedAt,stale}`. Probability and change are fractions (0.03 change = 3 percentage points). Only selected world-event binary markets; no betting/deposit/trade links or transaction endpoints. The verified free Manifold API is the default replacement for Polymarket connection failures in this environment. `PREDICTIONS_PROVIDER=polymarket` enables the public Polymarket adapter, with labeled Manifold fallback. Missing seven-day baselines stay null. Cache 15m.
- `GET /signals/macro?region=ee|eu` → `{region:'ee'|'eu',geo:'EE'|'EU27_2020',indicators:{id:'inflation'|'unemployment'|'gdp-growth',name_et,name_en,unit:string,frequency:'month'|'quarter',values:{period:string,value:number|null}[],available,updatedAt,stale}[],source:'Eurostat',sourceUrl:string,available,updatedAt,stale}`. Default ee; last 12 monthly / 8 quarterly observations. GDP uses quarter-on-quarter seasonally/calendar-adjusted real growth, unemployment harmonized seasonally adjusted %, inflation all-items HICP annual %. Reference period is always returned; a discontinued series is never labeled current. Cache six hours. HTML outage pages with HTTP 200 fail validation.

### Alert rules and private notifications

`AlertRule` has `id:string`, `minSeverity:number`, `enabled:boolean`, `createdAt:Timestamp`, `updatedAt:Timestamp` and `lastEvaluatedAt:Timestamp|null` alongside the `type` and `params` pair. Severity is an integer from 0 to 100. `type` discriminates the following strict `params` shapes:

- layer: `{layer:LayerId,bbox?:BBox}`;
- country: `{iso2:string}`;
- keyword: `{keyword:string}` (2–100 characters; matches normalized stored feature/news text);
- interconnector: `{id:'estlink-1'|'estlink-2'|'ee-lv',statuses:('reduced'|'outage')[]}`;
- price: `{kind:'market',symbol:string,direction:'above'|'below',threshold:number}` or `{kind:'electricity',direction:'above'|'below',threshold:number}`. Market thresholds use listing currency; electricity thresholds use EUR cents/kWh including configured VAT. Price matches have severity 100; reduced/outage interconnector matches have severity 60/100. Unknown/stale current prices or unknown status do not trigger.

- `electricity` takes `{direction:'above'|'below',threshold:number}` in final VAT-inclusive EUR cents/kWh. Both electricity forms allow -1000 through 1000000.
- `aurora` takes `{thresholdKp:number}` in the inclusive range 0–9. It evaluates recent observed planetary Kp. Severity is Kp scaled to 0–100 and rounded.

- Authenticated `GET /me/alert-rules` → `{rules:AlertRule[],updatedAt,stale:false}`.
- Authenticated `POST /me/alert-rules` accepts `{type,params,minSeverity?:number,enabled?:boolean}` → 201 `{rule:AlertRule}`; defaults 50/true; maximum 100 rules per user.
- Authenticated `PUT /me/alert-rules` accepts `{id:string,type?,params?,minSeverity?,enabled?}` → `{rule:AlertRule}`; partial update, resulting params must match resulting type.
- Authenticated `DELETE /me/alert-rules` accepts `{id:string}` → 204. Owner scoped; unknown/foreign ID returns 404.
- Conventional member aliases: authenticated `PUT /me/alert-rules/:id` accepts the same partial fields without body id → `{rule}`; authenticated `DELETE /me/alert-rules/:id` → 204.
- Existing authenticated `GET /me/notifications` remains `{notifications:Notification[],updatedAt,stale}`. V4 extends each `Notification` to `{id,type:'electricity'|'layer'|'country'|'keyword'|'interconnector'|'price',title,body,createdAt,readAt:Timestamp|null,alertId:string|null,ruleId:string|null,severity:number|null,data:Record<string,JSONValue>|null}`. Existing electricity notifications have null new fields. Existing PATCH read behavior is retained with this same DTO.
- Authenticated `POST /me/notifications/:id/read` → `{notification:Notification}`; idempotent, owner scoped, unknown/foreign ID 404.
- Every five minutes a recorded job evaluates enabled rules. New layer/news matches must be observed after rule creation. Deduplication persists across restarts; a price/status rule rearms after an observed nonmatching state, rather than alerting on every poll. Repeated feature matches do not resend unless severity moves into a higher band. Inbox persistence precedes optional Web Push; delivery failure leaves the inbox intact.
- `/stream` adds `alert.triggered` → `{ruleId:string,notification:Notification,updatedAt:Timestamp,stale:false}`. These frames are **recipient private**, including durable replay: unauthenticated/other-user streams never receive them. Public v3 frames remain public. Deleting a user removes private stream records.

### Time travel and source health

- Existing `GET /events` adds `from`/`to`, filtering event `startedAt` in `[from,to)`. Existing `since` still filters `updatedAt`; its implicit 24h default applies only when no historical range is supplied. Existing response shape is unchanged.
- `GET /timeline/summary?from=&to=&bucket=hour|day` → `{from:Timestamp,to:Timestamp,bucket:'hour'|'day',buckets:{from:Timestamp,to:Timestamp,counts:Record<LayerId,number>}[],available,updatedAt,stale}`. Default day/last 24h; maximum 31 days for hourly and 366 days for daily. Dense UTC buckets include zeros for every layer and count retained feature starts/observations once, not each refresh. Static assets count at their documented reference start. Ephemeral flight/ship retention also limits their historical histogram.
- `/health` retains all existing fields and adds `dataSources:{id,name,available:boolean,configured:boolean,lastAttemptAt:Timestamp|null,lastSuccessAt:Timestamp|null,lastError:string|null,attribution:string,licenseUrl:string}[]`. Missing optional keys are explicit, not provider successes. Every source module uses bounded requests/reconnect, retry/backoff, persistent cache/real fallback, provenance and a health record. A valid empty feed is distinct from a failed fetch. Rate budgets/cooldowns persist so restarting cannot reset a provider quota.

### Sources, access and attribution (v4)

Endpoint checks include content/shape, not just HTTP status. Verification results are retained in `backend/verification/upstreams-v4.json` and the release report. Licenses below apply to data, separately from application code. Keep attribution visible with layers/panels and retain database-license notices with redistributed extracts. No commercial-data permission is inferred merely from a public URL.

| Source / selected access                                                                                                                                                                                                                                                                                                                          | Access and reuse requirements                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [USGS GeoJSON](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php), `.../summary/all_day.geojson` (verified JSON)                                                                                                                                                                                                                      | US government public-domain earthquake data; credit U.S. Geological Survey, link original event. [USGS copyright](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits). Five-minute shared cache.                                                                                                                                                                                                        |
| [NASA EONET v3](https://eonet.gsfc.nasa.gov/docs/v3), `api/v3/events` (initially verified JSON; final probe HTTP 500, credited GDACS fallback)                                                                                                                                                                                                    | NASA metadata is openly available; credit NASA EONET and linked original event sources, whose own rights still apply. [Disclaimer](https://eonet.gsfc.nasa.gov/docs/v3#disclaimer). Fifteen-minute cache.                                                                                                                                                                                                                              |
| [GDACS](https://www.gdacs.org/gdacsapi/swagger/index.html), `api/events/geteventlist/MAP?eventtype=EQ` and separate TC/FL/VO/WF/DR requests (verified)                                                                                                                                                                                            | Free; acknowledge “Global Disaster Awareness and Coordination System, GDACS”. [Terms](https://www.gdacs.org/documents/2025/GDACS_Terms_of_use_Mar_25.pdf); alerts are advisory and not a replacement for national authorities. Multi-type MAP requests are invalid; fetch types separately.                                                                                                                                            |
| [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/api/area/), VIIRS CSV area API                                                                                                                                                                                                                                                                  | Free registered `FIRMS_MAP_KEY` required; documentation verified, authenticated data cannot be verified without a key. NASA/LANCE/FIRMS acknowledgement and [data citation](https://www.earthdata.nasa.gov/data/tools/firms/citation) required. No anonymous fake detections. Fifteen-minute global shared cache; cluster detections rather than treating every pixel as a separate incident.                                          |
| [GDELT exports](https://data.gdeltproject.org/gdeltv2/lastupdate.txt) (verified manifest)                                                                                                                                                                                                                                                         | Free/unrestricted data reuse with citation/link to [GDELT Project terms](https://www.gdeltproject.org/about.html). Download the listed small event export or at most eight preceding 15-minute exports if it is not published yet; validate hostname/path, deduplicate event IDs and aggregate country/day. Respect original publisher rights for linked headlines. Fifteen-minute shared ingestion.                                   |
| [Estonian Environment Agency warnings](https://www.ilmateenistus.ee/ilma_andmed/xml/hoiatus.php) and [Meteoalarm feeds](https://feeds.meteoalarm.org/) (verified country Atom/CAP feeds)                                                                                                                                                          | Credit Keskkonnaagentuur and originating national meteorological services/EUMETNET. Meteoalarm [CC BY 4.0 license and API portal](https://api.meteoalarm.org/) and [terms](https://meteoalarm.org/en/live/page/terms-and-conditions) apply; retain source, issue/expiry times, severity and attribution, do not claim to issue official warnings. Europe-wide guessed Atom URL was 404; use published country feeds. Ten-minute cache. |
| Flights: [adsb.lol API](https://www.adsb.lol/docs/open-data/api), bounded `/v2/point/lat/lon/radius` (verified)                                                                                                                                                                                                                                   | ODbL 1.0: credit adsb.lol contributors, link license, share-alike duties for redistributed adapted databases. Anonymous 500/day; optional free key, no quota evasion. [OpenSky terms](https://opensky-network.org/about/terms-of-use) require written permission for operational REST use; OpenSky is replaced rather than silently relying on educational exemption.                                                                  |
| Ships: [AISStream documentation](https://aisstream.io/documentation), `wss://stream.aisstream.io/v0/stream`                                                                                                                                                                                                                                       | Free registered `AISSTREAM_KEY` required; docs/protocol verified, authenticated feed cannot be verified without a key. Provider terms apply; no blanket open-data redistribution license is asserted. Credit AISStream and review its current API terms before public redistribution. Subscribe only to the Baltic rectangle, authenticate server-side, minimize stored positions and respect connection limits.                       |
| Static cables/energy: operator facts (Elering/Gasgrid/telecom operators), [OpenStreetMap](https://www.openstreetmap.org/copyright) terminal/plant locations                                                                                                                                                                                       | Credit operators for reference facts and © OpenStreetMap contributors; OSM-derived reference databases/extracts retain ODbL 1.0 terms. Schematic lines are identified as such. TeleGeography's freely visible map does not grant a free geometry redistribution license and is not imported.                                                                                                                                          |
| [Natural Earth boundaries](https://www.naturalearthdata.com/about/terms-of-use/), 1:110m admin-0 GeoJSON (verified)                                                                                                                                                                                                                               | Public domain; attribution retained voluntarily. Simplified boundaries omit some small territories and are not navigation/cadastral boundaries. Existing country/city gazetteer attribution remains in force.                                                                                                                                                                                                                          |
| [Elering Live](https://dashboard.elering.ee/), `/api/transmission/cross-border/latest`, `/api/system/with-plan` (verified JSON)                                                                                                                                                                                                                   | Free public access; credit Elering AS, preserve observation time and units. Provider terms apply; no unrestricted commercial redistribution license is asserted. Border capacity observations are kept separate from nameplate ratings. Five-minute shared cache.                                                                                                                                                                      |
| Country facts: [mledoze countries](https://github.com/mledoze/countries) + [World Bank API](https://api.worldbank.org/v2/) (verified)                                                                                                                                                                                                             | Country reference database ODbL 1.0; World Bank generally CC BY 4.0, subject to indicator-specific metadata/third-party exceptions and [additional terms](https://data.worldbank.org/summary-terms-of-use). Credit both. REST Countries v3 returns a deprecation object (HTTP 200), and is replaced; no paid v5 assumption. [Flagcdn](https://flagcdn.com/) SVG URLs are links, not repackaged artwork.                                |
| Estonia relations: [Statistics Estonia PxWeb API](https://andmed.stat.ee/api/v1/en/stat/) (verified catalog) and [Reisi Targalt / MFA](https://reisitargalt.vm.ee/) (verified country page)                                                                                                                                                       | Credit Statistics Estonia and retain table/period; [reuse conditions](https://www.stat.ee/en/about-statistics/principles-and-legal-basis/terms-use). Travel pages retain MFA copyright; return a factual presence flag, short title and source link, not copied full advice. Unsupported country/table data remains null.                                                                                                              |
| Central banks: [ECB SDMX](https://data-api.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.DFR.LEV?format=csvdata&lastNObservations=1), [Federal Reserve](https://www.federalreserve.gov/monetarypolicy/openmarket.htm), [Bank of England](https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp) and official meeting calendars (verified) | Quote sources, units and effective/reference dates. ECB [statistics reuse policy](https://www.ecb.europa.eu/stats/ecb_statistics/governance_and_quality_framework/html/usage_policy.en.html); Fed public government material with credits; BoE [terms](https://www.bankofengland.co.uk/legal) apply. No implied central-bank endorsement.                                                                                              |
| Commodity futures: free Yahoo chart observations (`BZ=F`, `TTF=F`, `GC=F`, `ZW=F`)                                                                                                                                                                                                                                                                | Existing chart adapter/provider terms apply; public accessibility is not an open redistribution license. Intended for this personal/noncommercial school dashboard; credit Yahoo Finance and underlying exchanges, retain quote time/currency/unit. No paid-only API is required, no bulk commercial redistribution grant is claimed.                                                                                                  |
| Predictions: [Polymarket public API documentation](https://docs.polymarket.com/) / [Manifold API](https://docs.manifold.markets/api)                                                                                                                                                                                                              | Read-only informational fields only. Polymarket endpoints failed connection checks in this environment; the verified Manifold API is the labeled free fallback. Manifold permits personal/noncommercial integrations under provider terms, 500 requests/minute maximum; commercial data/AI-training licensing is separate. Attribute the actual provider; no market/trading links, no authenticated trading actions.                   |
| [Eurostat Statistics API](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction) (uppercase codes and explicit `format=JSON` verified)                                                                                                                                                                      | European Commission reuse policy / CC BY 4.0 attribution: source Eurostat, dataset and reference period. HTTP-200 maintenance HTML is rejected. HICP classification changes/discontinued series must retain their real periods rather than fabricate 2026 values. Six-hour cache.                                                                                                                                                      |
| Capital weather / FX                                                                                                                                                                                                                                                                                                                              | Existing Open-Meteo CC BY 4.0 attribution and free/noncommercial endpoint terms, Frankfurter/ECB terms and source dates remain in force.                                                                                                                                                                                                                                                                                               |

New configuration is documented in `.env.example`: `FIRMS_MAP_KEY`, `AISSTREAM_KEY`, optional `ADSB_LOL_KEY`, `ADSB_DAILY_REQUEST_LIMIT` (480 default), `ADSB_MIN_INTERVAL_SECONDS` (180 default), `PREDICTIONS_PROVIDER=manifold`, `MAP_JOBS_ENABLED`, and source timeout/retention settings. Keys never enter responses, URLs in logs, source-health errors or fixtures. No front-end code is part of this backend revision.

## v3: globe events, traceable briefings, streaming and richer markets

Written before implementation. The HTTP base remains `/api/v1`; v3 describes the contract revision, not a new URL prefix. All JSON errors retain `{error:{code,message}}`. All new JSON data responses include `updatedAt:Timestamp,stale:boolean`. Missing provider observations are null/empty, never simulated in real mode. Fixtures are available only through `npm run dev:mock` and isolated tests. Existing routes below remain supported.

### Shared v3 types and article change

Every Article returned anywhere now also contains `countries:{iso2:string,confidence:number}[]` (uppercase ISO 3166-1 alpha-2, confidence 0–1, descending confidence) and `location:{name:string,lat:number,lon:number}|null`. Confidence is a deterministic matching score, not a calibrated probability. No positive match means `countries:[],location:null`. Title matches outweigh summary matches. Country/capital/city names, English demonyms and curated Estonian demonyms/inflections are matched at word boundaries, with explicit disambiguation for names such as Georgia, Jordan, Chad, Turkey, Congo, Korea and city-name collisions. The seeded gazetteer contains all ISO countries/territories, country centroids, capitals, English/Estonian country names and aliases, and at least the 500 largest populated cities plus capitals and Estonian locations. Reference-data sources and licenses are recorded in backend documentation.

`Event = {id:string,title:string,category:string,importance:number,isBreaking:boolean,location:{name,lat,lon},countries:{iso2,confidence}[],startedAt:Timestamp,updatedAt:Timestamp,outletCount:number,articles:Article[]}`. An event is a geolocated story cluster with at least two independent outlets. Category may use the existing category vocabulary plus `conflict|disaster|elections|lifestyle`. Importance is an integer 0–100 from independent-outlet coverage, new outlets in the last two hours, outlet home-country diversity and category weight. Multiple feeds/languages of the same outlet count once. Breaking requires both the configured importance threshold and configured minimum number of newly observed outlets in sixty minutes. Growth uses persisted first observation of each outlet in that cluster, not later feed refreshes or rewritten publication timestamps. Startup backfill does not pretend historic coverage just arrived.

### Globe and briefing endpoints

- `GET /events?since=Timestamp&minImportance=0&limit=100` → `{events:Event[],updatedAt,stale}`. `since` filters event updates (inclusive); default last 24 hours. `minImportance` is 0–100; limit 1–200. Sorted by importance descending, then updatedAt/id descending. Events without a reliable primary location are omitted.
- `GET /events/:id/briefing?language=et|en` → `{eventId:string,language:'et'|'en',mode:'extractive',steps:BriefingStep[],updatedAt,stale}`. Default language comes from preferences or Estonian. `BriefingStep={kind:'where'|'what'|'sources'|'context'|'timeline',text:string,focus?:{lat,lon,zoom},articleIds:string[],sentences:{text:string,articleIds:string[]}[]}`. Every step and every sentence has at least one existing source article ID. `text` is the joined sentence text. Factual content is quoted/extracted from RSS title/summary; Estonian/English connective labels do not translate or invent reported facts. A where step names the matched location; what extracts the lead; sources quotes differing outlet headlines; timeline lists their original publication times; context cites up to three earlier geolocated events in the same country within 30 days. Absent earlier coverage is omitted. 404 `EVENT_NOT_FOUND` for unknown/unlocated events. No LLM rewriting is enabled; the optional LLM feature is deliberately not required for this implementation, and no key is needed.

### Server-Sent Events

- `GET /stream?symbols=AAPL,TAL1T` → `200 Content-Type:text/event-stream`, never a JSON array. Symbols are optional (defaults to the dashboard watchlist), unique, maximum 20, validated against active instruments. Cookies/CORS match ordinary endpoints. Each connection starts with a `: connected` comment and sends `: heartbeat` every 25 seconds. Event frames have monotonic decimal `id`, `event` and one JSON `data` value. `retry:3000` advises browser reconnection.
- `Last-Event-ID` (or `lastEventId` query for clients without header support) resumes all retained matching messages after that ID, in order, without duplicates; persisted replay survives process restarts. A future/unknown/expired ID returns 409 `STREAM_CURSOR_EXPIRED` before opening the stream. An ID of `0` replays retained history from the beginning. Retention is at least 24 hours; slow clients are disconnected instead of receiving unbounded buffers. Per-connection symbol filtering applies to replay and live price ticks. No events are published merely because a client requests a cached snapshot.
- `event.breaking` / `event.updated` data → `{event:Event,updatedAt:Timestamp,stale:false}`; breaking is emitted on transition into breaking, otherwise materially changed events produce updated. Existing backfill is silent.
- `price.tick` data → `{symbol:string,price:number,currency:string,time:Timestamp,live:boolean,provider:string,updatedAt:Timestamp,stale:boolean}`. Provider WebSocket trades use `live:true`; REST polling uses `live:false`. At most one persisted/broadcast tick per second per symbol across provider/poll input. Unsupported/non-US instruments and unavailable WebSocket connections are polled. No fabricated ticks during an upstream outage; real cached poll results may be emitted with `stale:true` only when their observed timestamp changes. REST v2 quote DTOs remain snapshots; the live flag belongs to the stream tick.
- `electricity.published` data → `{area:'ee',date:Date,resolutionMinutes:15|60,slotCount:number,updatedAt:Timestamp,stale:false}` after a real nonempty day is first stored or its prices change. Cached reads do not publish again.

### Rich market endpoints

`MarketRange='1D'|'5D'|'1M'|'6M'|'1Y'|'5Y'`; `Candle={time:Timestamp,open:number,high:number,low:number,close:number,volume:number|null}`. Times identify UTC bar starts; OHLC is ordered and volume is summed only when supplied. Missing bars/volume are not filled. Stored provider candles are distinct from legacy backend-observed quote buckets. History responses disclose provider; adjusted/total-return prices are not silently substituted for OHLC. Unknown active symbols return 404 `INSTRUMENT_NOT_FOUND`.

- `GET /markets/:symbol/candles?range=1M&interval=1d` → `{symbol,currency,range:MarketRange,interval:'1m'|'5m'|'15m'|'30m'|'1h'|'1d'|'1wk'|'1mo',candles:Candle[],provider:string,updatedAt,stale}`. Range defaults 1M. Default intervals: 1D=5m, 5D=15m, all longer ranges=1d. 1D/5D permit intraday or daily bars; 1M permits 5m or coarser; 6M/1Y/5Y permit daily/weekly/monthly only. Invalid combinations return 400. Results are stored, cached (intraday one minute, longer six hours), deduplicated by symbol/interval/time, and served stale from real storage after provider failure; no available real bars yields 503. Baltic history uses available provider bars and may be unavailable rather than manufactured.
- `GET /markets/heatmap?universe=baltic|us|eu` → `{universe,sectors:{sector:string,symbols:{symbol,name,currency,price:number|null,changePct:number|null,marketCap:number|null}[]}[],updatedAt,stale}`. Default baltic. Universes are the backend's documented curated stock universes (not a claim of exchange-wide completeness). Market cap is in each symbol's trading currency. Unknown capitalization stays null, so the frontend can explicitly omit it from a cap-weighted treemap. Sector is sourced from the issuer/provider/reference catalog, otherwise `Unknown`.
- `GET /markets/movers?universe=baltic|us|eu&limit=10` → `{universe,gainers:Mover[],losers:Mover[],mostActive:Mover[],updatedAt,stale}`; default us, limit 1–20. `Mover={symbol,name,currency,price,changePct,volume:number|null}`. Gainers/losers contain only positive/negative changes; mostActive requires observed volume. Comparisons are within the selected curated universe. No invented activity numbers.
- `GET /markets/:symbol/news?limit=20` → `{symbol,items:Article[],updatedAt,stale}`, limit 1–100. Matches ticker/company aliases at word boundaries, rejects ambiguous bare short tickers unless ticker notation or financial context is present, and uses the stored news corpus. Unknown issuer coverage is an empty list. User saved flags and news exclusions still apply.
- `GET /markets/:symbol/profile` → `{symbol,name,exchange,currency,sector:string|null,marketCap:number|null,fiftyTwoWeekLow:number|null,fiftyTwoWeekHigh:number|null,peRatio:number|null,dividendYield:number|null,provider:string,updatedAt,stale}`. Yield is a fraction (0.02 = 2%). Quote metadata and keyed issuer-profile/metrics APIs are used where available; unavailable fundamentals remain null, not zero or estimates. Profiles cache six hours and retain real stale fallback.
- `GET /markets/compare?symbols=AAPL,MSFT&range=1M` → `{range:MarketRange,series:{symbol,currency,baselineTime:Timestamp|null,points:{time:Timestamp,changePct:number}[],error:string|null}[],updatedAt,stale}`. Two to ten distinct validated symbols. Each series starts at its own first actual close in the requested range; percentage performance is in the listing currency, not FX adjusted. Trading calendars are not interpolated. A failed symbol has no points and an explicit error; all failed symbols return 503.
- `GET /markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02` → `{symbol,amountEur:number,requestedDate:Date,purchaseDate:Date,valuationDate:Date,currency:string,shares:number,purchasePrice:number,currentPrice:number,initialFxRate:number,currentFxRate:number,priceValueEur:number,dividendsEur:number|null,dividendsIncluded:boolean,finalValueEur:number,gainEur:number,returnPct:number,dividendMethod:'cash-no-reinvestment'|'unavailable',updatedAt,stale}`. Amount is EUR, positive and ≤1e9; dates from 1970 through today. Uses first available trading close on/after the date (maximum seven-day gap), latest actual close, fractional shares, and ECB rates at purchase/valuation dates. Historical prices are split adjusted when the provider supplies split events; split conversions are disclosed in docs and prices/dividends adjusted consistently. Cash dividends are added without reinvestment only when the upstream supplies dividend events; missing dividend data is null/false, never assumed zero. No fees/tax. Invalid/future dates return 400; no supported trading history/FX returns 422 `HISTORY_UNAVAILABLE`/`FX_UNAVAILABLE` rather than using today's FX for the past. A provider outage without cache returns 503.

### Providers and operational configuration

History uses verified free Yahoo chart endpoints with provider metadata, explicit stored fallback and upstream timeouts/retries. A stored `1D` candle fallback selects the latest observed UTC session day, so weekends/holidays do not discard the last session when the API cache has been evicted. Finnhub company profile/basic-financial metrics and US trade WebSocket are enabled only with `FINNHUB_KEY`; no key means real REST polling. Endpoint availability/plan restrictions are verified and recorded; unavailable fundamentals are null. The verified Frankfurter/ECB date endpoint supplies historical FX. Country/city reference data is downloaded during a reproducible import step and committed for offline seed, never fetched on every startup. No new endpoint depends on an LLM.

New environment settings (also in backend/.env.example): `EVENT_BREAKING_THRESHOLD=70`, `EVENT_BREAKING_MIN_OUTLETS=3`, `STREAM_POLL_SECONDS=60`, `STREAM_RETENTION_HOURS=24`, `STREAM_MAX_CLIENTS=100`, `FINNHUB_WS_ENABLED=true` (effective only with a key), and `FINNHUB_WS_MAX_SYMBOLS=20`. One API/scheduler process owns live provider subscriptions and durable stream publication; use a shared pub/sub transport before running multiple streaming API replicas. Each WebSocket is timeout/heartbeat monitored and reconnects with exponential backoff; no connection is attempted with an empty key. Provider keys never appear in stream data or logs.

Verified provider details: Yahoo chart and saved-screen endpoints work without a key; Yahoo quoteSummary returns 401 and is not used. Nasdaq's public stock screener/issuer-summary endpoints supply available fundamentals, and Nasdaq Baltic `/statistics/en/capitalization` and `/statistics/en/shares` supply EUR capitalizations, sectors and daily quotes. Market cap for a secondary US listing is converted from USD to the requested listing currency with ECB FX; listing-specific 52-week ranges still come from that listing's chart. Baltic daily fallback ticks use the exchange's published session date at UTC midnight, not a fabricated trade time. What-if uses the provider's already split-adjusted OHLC/dividend units (verified around AAPL's 2020 split); it never applies a split twice. `shares` are equivalent split-adjusted units at valuation, and quoted purchase prices use that same basis. Stream defaults select at most the first 20 dashboard watchlist symbols.

Mock mode seeds geolocated clusters, observed growth and a mix of breaking/nonbreaking events, bilingual traceable briefings, candles/profiles/dividends/FX for all catalog symbols, all universes, comparisons and what-if examples, plus deterministic durable stream frames for reconnect tests. It makes no upstream HTTP/WebSocket calls. The real-server audit covers every new JSON route and bounded SSE connect/replay checks against the running server; stream connections are cancelled after verification.

## Backend audit corrections (v2.1)

The base URL remains `/api/v1`. These changes are recorded before implementation:

- `GET /news` accepts `sort=top|latest`, default `top`. The response stays `{ items:ArticleV2[], nextCursor:string|null, updatedAt, stale }`. `latest` uses strict descending `(publishedAt,id)` pagination. `top` uses a server-persisted, 30-minute ranking snapshot; its opaque cursor binds the snapshot, filters and user so pagination does not repeat articles when scores change. Cross-outlet versions of one event are collapsed in the feed, while `/news/stories` retains the outlets. Ranking uses distinct-outlet importance, six-hour half-life, evergreen/PR demotion and diversity caps. `top` returns fewer items when necessary rather than filling the top ten with a topic flood. Explicit source/category/topic filters still apply; broad-category caps are waived only when that category/topic was explicitly selected. Cluster caps and duplicate suppression always apply. Top-ten broad-category cap is two, top-twenty source cap is three, and no source has more than two consecutive items.
- Authenticated `GET /me/news-filters` → `{ filters:{id:string,kind:'source'|'category'|'keyword',value:string,createdAt:Timestamp}[] }`.
- Authenticated `POST /me/news-filters` accepts `{kind:'source'|'category'|'keyword',value:string}` → 201 `{filter:{id,kind,value,createdAt}}`. Sources and categories must exist; keywords are normalized, 2–100 characters. Filters are idempotent, maximum 100 per user. These implement “Näita vähem”.
- Authenticated `DELETE /me/news-filters/:id` → 204, owner scoped. Preferences do not silently change. Filters apply to both ranked/latest feeds and recommendations; stories/search remain explicit exploration endpoints.
- Admin-only `GET /admin/feeds` → `{feeds:{id,name,feedUrl,active,language,region,category,lastAttemptAt:Timestamp|null,lastSuccessAt:Timestamp|null,lastError:string|null,lastErrorAt:Timestamp|null,newArticles24h:number,newestArticleAt:Timestamp|null,upstreamNewestAt:Timestamp|null,lagging:boolean}[],updatedAt:Timestamp,stale:boolean}`. `newArticles24h` counts first insertions, not refreshed/re-dated articles. A feed is lagging if its upstream has newer items while the newest stored publication is more than an hour old. Fetch attempts are persisted separately from cache hits. Old publication timestamps are never moved forward for an existing article.
- `/health` adds `mode:'real'|'mock'` and `jobsEnabled:boolean` to its existing exact shape. The audit refuses `mode:'mock'`. Fixtures are served only through the `dev:mock` launcher; test harnesses use isolated test databases. Live startup rejects fixture markers/articles/caches, and the cache layer rejects fixture provenance in real mode. Failed upstreams supply cached real data with `stale:true` or a JSON error.
- `GET /admin/jobs` adds `trigger:'manual'|'startup'|'cron'|'audit'` to each job row so a scheduler run can be distinguished from startup or manual work. Historical rows keep `manual`; they are not retroactively called cron runs. Ranked feeds collapse cross-outlet copies; `sort=latest` retains chronological outlet versions. Both category and topic are capped at two in the ranked top ten unless explicitly selected.
- Feed `lagging` identifies newer parsed upstream content that failed to persist while stored content is over an hour old. A successful full ingestion can retain an older original publication date for a known GUID; such re-emissions are not new missing articles. Last historical errors remain visible after recovery.
- Audit-disabled optional Web Push is reported as an expected, schema-validated `503 PUSH_DISABLED`, rather than a successful subscription. No outbound email/push is enabled by the audit. Missing notifications are tested as expected 404 with the error schema. All expected non-2xx outcomes are explicit in audit reports.
- `scripts/audit.ts` enumerates every registered contract endpoint (including auth, writes, health and docs), creates isolated audit-owned account data and cleans it up, validates bodies against the shared Zod schemas, and records before/after Markdown and JSON tables under `verification/`. It reads secrets only from the local environment; reports never contain credentials or cookies.

This is the authoritative contract for the next backend release. It is written before implementation. The HTTP base remains `/api/v1` so the existing frontend can migrate incrementally. Existing fields remain unless explicitly superseded below. All numbers are unformatted JSON numbers. `Timestamp` means ISO 8601 with an offset; `Date` means `YYYY-MM-DD`. Every public data result has `updatedAt: Timestamp` and `stale: boolean` unless its complete shape explicitly omits them. Errors retain `{ "error": { "code": string, "message": string } }` and correct 4xx/5xx statuses. No fabricated production observations; missing history is an empty series, unavailable current values are null.

## v2 shared schemas

```ts
type Meta = { updatedAt: Timestamp; stale: boolean };
type Region = "ee" | "world";
type Category =
  | "politics"
  | "economy"
  | "tech"
  | "science"
  | "sport"
  | "culture"
  | "world";
type ArticleV2 = Article & {
  region: Region;
  category: Category;
  storyId: string | null;
};
type MoneyPrice = {
  priceEurMwh: number;
  priceCentsKwh: number;
  priceCentsKwhWithVat: number;
};
type ElectricitySlot = MoneyPrice & {
  from: Timestamp;
  to: Timestamp;
  price: number;
};
type ElectricityWindow = {
  hours: number;
  from: Timestamp;
  to: Timestamp;
  avgPrice: number;
  avgPriceEurMwh: number;
  avgPriceCentsKwh: number;
  avgPriceCentsKwhWithVat: number;
};
type Instrument = {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  kind: "stock" | "etf" | "index" | "crypto" | "commodity";
  providerSymbol: string;
  active: boolean;
};
type QuoteV2 = {
  symbol: string;
  name: string;
  exchange: string;
  price: number;
  currency: string;
  change: number;
  changePct: number;
  sparkline: number[];
};
type Candle = {
  time: Timestamp;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
};
type Story = {
  id: string;
  title: string;
  lead: ArticleV2;
  articles: ArticleV2[];
  outletCount: number;
  updatedAt: Timestamp;
};
type Alert = {
  id: string;
  thresholdCentsKwhWithVat: number;
  enabled: boolean;
  createdAt: Timestamp;
};
type Notification = {
  id: string;
  type: "electricity";
  title: string;
  body: string;
  createdAt: Timestamp;
  readAt: Timestamp | null;
  alertId: string | null;
};
type HoldingInput = {
  symbol: string;
  quantity: number;
  buyPrice: number;
  currency: string;
  boughtAt: Date;
};
type Holding = HoldingInput & {
  id: string;
  currentPrice: number | null;
  currentValueEur: number | null;
  costEur: number | null;
  profitLossEur: number | null;
  profitLossPct: number | null;
  allocationPct: number | null;
};
type Stop = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  code: string | null;
};
type Holiday = { date: Date; name: string; nameEn: string };
type WeatherExtras = {
  airQuality: {
    pm25: number | null;
    pm10: number | null;
    europeanAqi: number | null;
    alderPollen: number | null;
    birchPollen: number | null;
    grassPollen: number | null;
    available: boolean;
    stale: boolean;
  };
  sun: {
    sunrise: Timestamp;
    sunset: Timestamp;
    dayLengthMinutes: number;
    uvIndexMax: number | null;
  };
  warnings: {
    id: string;
    title: string;
    description: string;
    from: Timestamp | null;
    to: Timestamp | null;
    severity: string;
  }[];
  warningsAvailable: boolean;
  stale: boolean;
};
type DigestContent = {
  stories: Story[];
  weather: object | null;
  electricity: ElectricityWindow | null;
  portfolioChangeEur: number | null;
  unavailable: string[];
};
```

`DigestContent.weather` is exactly the existing `/weather` response or null. Source-provided fields missing from an observation stay null. Electricity values exclude distribution/network charges; VAT is configured using `ELECTRICITY_VAT_RATE=0.24`. Legacy `price` and `avgPrice` remain EUR/MWh. Hourly averages are duration weighted and require a complete local hour; repeated autumn hours have different UTC offsets/timestamps. Day selection always uses Europe/Tallinn. Duplicate or overlapping upstream slots are rejected/deduplicated before averages. Current price is the slot containing the actual current instant.

## Phase 0 endpoint changes

| Method and path                                                      | Exact successful JSON response / input                                                                                                                                                                                                           |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET /electricity?day=today\|tomorrow                                 | `{ area:'ee', unit:'EUR/MWh', resolutionMinutes:15\|60, vatRate:number, current:ElectricitySlot\|null, prices:ElectricitySlot[], hourlyAverage:ElectricitySlot[], cheapestWindow:ElectricityWindow\|null, available:boolean, updatedAt, stale }` |
| GET /electricity/window?hours=3&day=today                            | `{ from, to, avgPrice, avgPriceEurMwh, avgPriceCentsKwh, avgPriceCentsKwhWithVat }`; hours 1–24                                                                                                                                                  |
| GET /news?region=ee\|world&category=&source=&topic=&cursor=&limit=20 | `{ items:ArticleV2[], nextCursor:string\|null, updatedAt, stale }`; limit 1–100; old topic filter retained; cursor is strict descending `(publishedAt,id)`                                                                                       |
| GET /news/sources                                                    | `{ sources:{ id,name,language:'et'\|'en',region:Region,category:Category }[] }`                                                                                                                                                                  |
| GET /markets?symbols=                                                | `{ quotes:QuoteV2[], updatedAt, stale }`; up to 100 symbols; omitted query uses the user's/default catalog watchlist                                                                                                                             |
| GET /markets/search?q=                                               | `{ instruments:Instrument[], updatedAt, stale }`; q 0–100 characters, case-insensitive symbol/company matching, maximum 50 results                                                                                                               |
| GET /markets/:symbol?range=intraday\|1M\|6M\|1Y\|5Y                  | `{ instrument:Instrument, quote:QuoteV2\|null, range:string, history:Candle[], updatedAt, stale }`; default 1M; 404 unknown symbol                                                                                                               |

The default catalog contains approximately 40 verified instruments across the Baltic, US/EU, ETFs/indexes, crypto and commodities. Delisted/unresolvable tickers are retained only when marked inactive, never supplied with invented quotes. A provider outage returns stale cache; partial lists omit unavailable symbols and set stale. Provider rate limits trigger a second verified provider when available. History is persisted; unsupported/free-tier history returns only stored real observations. BTC/ETH/SOL use CoinGecko when available, otherwise a verified free alternative documented below. Search is backed by the seeded instrument table and needs no provider credentials.

The current catalog has 47 active symbols. Quote observations accumulate into five-minute and daily OHLC buckets; these contain only prices actually observed by this backend and are replaced/enriched when full provider candles are available. Yahoo daily change uses the prior trading-day close, not the beginning of the chart range. Demo/mock databases are marked internally and cannot be started as a live API. Bootstrap administrator emails apply to matching existing users when running the reference seed, as well as new registrations.

News URL normalization upgrades HTTP, removes fragments/tracking parameters, AMP and mobile variants and trailing slashes while retaining semantic query parameters. Deduplication also compares normalized source/title and title trigram Jaccard similarity above 0.85 within 48 hours. International source region comes from source metadata, never title heuristics. New category names are distinct from legacy topic IDs.

Near-title comparisons are scoped to an outlet so that different outlets' versions remain available for story clustering. The current verified catalog uses DGR1R, ROE1L and EFT1T rather than obsolete/example spellings. Yahoo chart endpoints are the verified independent market fallback; CoinGecko supplies batched EUR crypto observations. Public Yahoo endpoints are undocumented, so failures retain stored history. Tallinn's old `data/stops.xml` returned 404; the verified `data/gtfs.zip` is the stop source and `siri-stop-departures.php` supplies live departures.

## Phase 1 endpoints

All paths below are under `/api/v1`; `/me/*` requires a session. All POST creations return 201, deletes 204, and PUT/PATCH/GET 200 unless specified. Input objects reject unknown fields.

| Method and path                                       | Exact JSON shape                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET /news/stories?limit=20&region=                    | `{ stories:Story[], updatedAt, stale }`; limit 1–100                                                                                                                                                                                                                                                                                                                                                 |
| GET /search?q=&from=&to=&source=&limit=20             | `{ items:ArticleV2[], total:number, updatedAt, stale }`; q 1–200 chars, literal Unicode words, dates inclusive, limit 1–100                                                                                                                                                                                                                                                                          |
| GET /news/trending                                    | `{ topics:{ keyword:string, count:number, baselineDaily:number, growthPct:number }[], updatedAt, stale }`                                                                                                                                                                                                                                                                                            |
| GET /electricity/appliances                           | `{ appliances:{ id:string, name:string, nameEn:string, kwh:number, durationMinutes:number }[], updatedAt, stale }`                                                                                                                                                                                                                                                                                   |
| GET /electricity/cost?kwh=&durationMinutes=&day=today | `{ kwh:number, durationMinutes:number, vatRate:number, now:CostWindow\|null, cheapest:CostWindow\|null, mostExpensive:CostWindow\|null, updatedAt, stale }`; `CostWindow={from,to,avgPriceEurMwh,avgPriceCentsKwhWithVat,costEur,costEurWithVat}`; kWh positive ≤1000, duration 15–1440 in multiples of 15, constant consumption over the duration; now starts at the next complete slot boundary    |
| GET /electricity/stats?period=day\|week\|month        | `{ period:string, from:Timestamp, to:Timestamp, current:PriceStats\|null, previousYear:PriceStats\|null, changePct:number\|null, updatedAt, stale }`; `PriceStats={avgPriceEurMwh,minPriceEurMwh,maxPriceEurMwh,avgPriceCentsKwhWithVat,slotCount:number,coveragePct:number}`; calendar period to date in Tallinn; previous year same elapsed calendar range; partial stored periods report coverage |
| GET /me/alerts                                        | `{ alerts:Alert[] }`                                                                                                                                                                                                                                                                                                                                                                                 |
| POST /me/alerts                                       | input `{ thresholdCentsKwhWithVat:number, enabled?:boolean }` → `{ alert:Alert }`; threshold -1000–1000, maximum 20 per user                                                                                                                                                                                                                                                                         |
| DELETE /me/alerts/:id                                 | 204; scoped to owner                                                                                                                                                                                                                                                                                                                                                                                 |
| GET /me/notifications                                 | `{ notifications:Notification[] }`; newest 100                                                                                                                                                                                                                                                                                                                                                       |
| PATCH /me/notifications/:id                           | input `{ read:boolean }` → `{ notification:Notification }`                                                                                                                                                                                                                                                                                                                                           |
| GET /push/key                                         | `{ enabled:boolean, publicKey:string\|null }`                                                                                                                                                                                                                                                                                                                                                        |
| POST /me/push-subscriptions                           | input `{ endpoint:string, keys:{ p256dh:string,auth:string } }` → `{ id:string }`; push optional, 503 when disabled                                                                                                                                                                                                                                                                                  |
| DELETE /me/push-subscriptions/:id                     | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /me/portfolio                                     | `{ holdings:Holding[], totalCostEur:number, totalValueEur:number, profitLossEur:number, profitLossPct:number\|null, partial:boolean, updatedAt, stale }`; totals cover valued holdings; partial when any quote/FX missing; EUR conversion uses latest ECB rates                                                                                                                                      |
| POST /me/portfolio                                    | input HoldingInput → `{ holding:{ id,symbol,quantity,buyPrice,currency,boughtAt } }`                                                                                                                                                                                                                                                                                                                 |
| PUT /me/portfolio/:id                                 | partial HoldingInput → `{ holding:{ id,symbol,quantity,buyPrice,currency,boughtAt } }`                                                                                                                                                                                                                                                                                                               |
| DELETE /me/portfolio/:id                              | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /currency/convert?from=EUR&to=USD&amount=1        | `{ from:string,to:string,amount:number,rate:number,convertedAmount:number,date:Date,updatedAt,stale }`; amount finite, absolute ≤1e12; supported ECB codes                                                                                                                                                                                                                                           |
| GET /currency/history?code=USD&days=30                | `{ base:'EUR',code:string,history:{date:Date,rate:number}[],updatedAt,stale }`; days 1–1826, actual reference/business dates only                                                                                                                                                                                                                                                                    |
| GET /weather?city=                                    | existing weather response plus `extras:WeatherExtras`                                                                                                                                                                                                                                                                                                                                                |
| GET /weather/compare?cities=tallinn,tartu             | `{ cities:WeatherComparison[],updatedAt,stale }`; 1–5 canonical IDs; `WeatherComparison={city:City,current:existingCurrent\|null,extras:WeatherExtras\|null,error:string\|null}`                                                                                                                                                                                                                     |
| GET /transport/stops?q=                               | `{ stops:Stop[],updatedAt,stale }`; max 50 Unicode name/code matches                                                                                                                                                                                                                                                                                                                                 |
| GET /transport/departures?stopId=                     | `{ stop:Stop,departures:{route:string,mode:string,destination:string,scheduledAt:Timestamp,expectedAt:Timestamp,delaySeconds:number,realtime:boolean}[],updatedAt,stale }`; next 30 departures; predictions explicitly distinguished from timetable times                                                                                                                                            |
| GET /me/stops                                         | `{ stops:Stop[] }`                                                                                                                                                                                                                                                                                                                                                                                   |
| POST /me/stops                                        | `{ stopId:string }` → 201, empty body                                                                                                                                                                                                                                                                                                                                                                |
| DELETE /me/stops/:stopId                              | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /calendar/today?date=YYYY-MM-DD                   | `{ date:Date,names:string[],holidays:Holiday[],nextHoliday:Holiday,daysUntilNextHoliday:number,updatedAt,stale }`; Tallinn today by default; Estonian public holidays, including movable Easter dates                                                                                                                                                                                                |
| GET /me/digest/today                                  | `{ date:Date,content:DigestContent,createdAt:Timestamp,updatedAt,stale }`; materialized once per local day, job at configured local hour, on-demand build if absent; unavailable providers listed explicitly                                                                                                                                                                                         |
| POST /me/history                                      | `{ articleId:string }` → 201, empty body; opt-out returns 204 without recording                                                                                                                                                                                                                                                                                                                      |
| GET /me/history                                       | `{ items:{ article:ArticleV2,openedAt:Timestamp }[],trackingEnabled:boolean }`; newest 100                                                                                                                                                                                                                                                                                                           |
| DELETE /me/history                                    | 204, clears only caller's history                                                                                                                                                                                                                                                                                                                                                                    |
| GET /me/recommendations                               | `{ items:ArticleV2[],updatedAt,stale }`; source/category affinities, excludes opened/saved articles; recent feed for users with no history                                                                                                                                                                                                                                                           |
| PUT /me/preferences                                   | existing partial shape plus optional `readingHistoryEnabled:boolean`, `digestEmailEnabled:boolean`; GET response includes both, defaults true/false respectively                                                                                                                                                                                                                                     |

Stories use TF-IDF/cosine across titles and summaries within 36 hours and include at least two distinct outlets. Story IDs are stable after creation. Trending compares distinct article mentions in the last 24 hours against the preceding seven complete days. Reading opt-out immediately clears stored reading records and disables future recording. Alerts notify at most once per alert and matching delivery date, with a uniqueness constraint. Push/email are off unless configured and explicitly opted into by a user. Portfolio buy prices are in their declared currency; cost and value use the same latest ECB FX basis, and never sum mixed currencies directly.

## Phase 2 operations

| Method and path                  | Exact JSON shape                                                                                                                                                                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET /health (outside API prefix) | `{ status:'ok'\|'degraded',database:'ok'\|'error',upstreams:{name:string,status:'ok'\|'stale'\|'unknown',lastSuccessAt:Timestamp\|null}[],lastSuccessfulJobAt:Timestamp\|null }`; 503 only if database is unavailable; no credentials or error internals |
| GET /api/openapi.json            | generated OpenAPI 3.1 document, validation and responses from shared Zod definitions                                                                                                                                                                     |
| GET /api/docs                    | Swagger UI documentation (HTML exception to the JSON API rule)                                                                                                                                                                                           |
| GET /api/v1/admin/jobs?limit=50  | admin only: `{ jobs:{id,name,startedAt,finishedAt:Timestamp\|null,status:'running'\|'success'\|'failed',error:string\|null}[] }`; errors are sanitized; 403 ordinary users                                                                               |

New configuration: `ELECTRICITY_VAT_RATE` (0.24), `ADMIN_EMAILS` (comma-separated bootstrap admins), `DIGEST_HOUR` (7, Europe/Tallinn), `SMTP_HOST`, `SMTP_PORT` (587), `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_SECURE` (false), `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `API_RATE_LIMIT` (300/IP/15min), `USER_RATE_LIMIT` (600/user/15min). Existing variables below remain supported. Demo users and synthetic 30-day history are restricted to explicit `npm run db:seed:demo`/mock mode, which refuses production and uses the isolated demo/mock database. Reference-only `db:seed` stays safe for production. No email or push is sent merely by creating seed data.

## Verification/replacement log (v2)

Provider checks, historic electricity comparison, exact new environment variables, phase commits and all curl commands are recorded under `backend/verification/`, `backend/PR_NOTES.md`, and `backend/README.md` as implementation proceeds. Optional upstreams are exposed as unavailable when verification fails; they never receive fabricated live observations. This contract is updated before any endpoint shape adjustment discovered during implementation.

## Original v1 reference (v2 additions above take precedence)

Backend owns this file and `/backend`; frontend owns `/frontend`. Base URL: `/api/v1`. JSON errors: `{ "error": { "code": "...", "message": "..." } }` with the appropriate HTTP status. Dates are ISO 8601 strings. Timestamps include a UTC offset. Prices are numbers, never formatted strings.

## Shared types

```ts
type PanelId = "news" | "weather" | "electricity" | "markets" | "currency";
type City = { id: string; name: string; lat: number; lon: number };
type User = { id: string; email: string; displayName: string };
type Article = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  sourceName: string;
  topic: string | null;
  publishedAt: string;
  imageUrl: string | null;
  saved: boolean;
};
type Preferences = {
  city: City;
  sources: string[];
  topics: string[];
  watchlist: string[];
  layout: PanelId[];
  language: "et" | "en";
};
```

## Endpoints (original v1 shapes)

| Method / path                                        | Response                                                                                                                                                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| GET /dashboard                                       | `{ layout: PanelId[], city: City, sources: string[], watchlist: string[] }`                                                                                                                                                   |
| GET /news?source=&topic=&cursor=&limit=20            | `{ items: Article[], nextCursor: string                                                                                                                                                                                       | null, updatedAt: string, stale: boolean }` |
| GET /news/sources                                    | `{ sources: { id: string, name: string, language: 'et'                                                                                                                                                                        | 'en' }[] }`                                |
| GET /weather?city=tallinn                            | `{ city: City, current: { tempC, feelsLikeC, windMs, windDir, precipMm, code, description }, hourly: { time, tempC, precipProb, code }[], daily: { date, minC, maxC, precipMm, code, sunrise, sunset }[], updatedAt, stale }` |
| GET /cities                                          | `{ cities: City[] }`                                                                                                                                                                                                          |
| GET /electricity?day=today\|tomorrow                 | `{ area: 'ee', unit: 'EUR/MWh', resolutionMinutes: 15\|60, current: { price, from, to }\|null, prices: { from, to, price }[], cheapestWindow: { hours, from, to, avgPrice }\|null, available: boolean, updatedAt, stale }`    |
| GET /electricity/window?hours=3&day=today            | `{ from: string, to: string, avgPrice: number }`                                                                                                                                                                              |
| GET /markets?symbols=TAL1T,AAPL                      | `{ quotes: { symbol, name, exchange, price, currency, change, changePct, sparkline: number[] }[], updatedAt, stale }`                                                                                                         |
| GET /currency                                        | `{ base: 'EUR', rates: { code, rate, changePct }[], date, updatedAt, stale }`                                                                                                                                                 |
| GET /nameday?date=YYYY-MM-DD                         | `{ date: string, names: string[] }`                                                                                                                                                                                           |
| POST /auth/register { email, password, displayName } | 201 `{ user: User }`, sets session cookie                                                                                                                                                                                     |
| POST /auth/login { email, password }                 | 200 `{ user: User }`, rotates session cookie                                                                                                                                                                                  |
| POST /auth/logout                                    | 204, clears session cookie                                                                                                                                                                                                    |
| GET /auth/me                                         | `{ user: User }` or 401                                                                                                                                                                                                       |
| GET /me/preferences                                  | `Preferences` (requires login)                                                                                                                                                                                                |
| PUT /me/preferences                                  | Partial `Preferences` body, returns complete `Preferences` (requires login)                                                                                                                                                   |
| GET /me/saved                                        | `{ items: Article[] }` (requires login)                                                                                                                                                                                       |
| POST /me/saved { articleId }                         | 201, empty body (requires login, idempotent)                                                                                                                                                                                  |
| DELETE /me/saved/:articleId                          | 204 (requires login, idempotent)                                                                                                                                                                                              |

## Clarifications recorded before implementation

- The blanket metadata instruction conflicts with explicit response shapes. `updatedAt` and `stale` appear on the five upstream data responses: news, weather, electricity, markets, currency. Other endpoints retain the exact shapes above.
- `today`, `tomorrow`, omitted name-day date, and electricity day boundaries use `Europe/Tallinn`, including 23/25-hour daylight-saving days. The default cheapest window is three elapsed hours across consecutive slots; it may be earlier in the requested day. All electricity prices exclude VAT/network fees; divide EUR/MWh by 10 for euro cents/kWh. No rounding is used when selecting the cheapest window. Missing slots break a window. A window that cannot be formed returns 404 `WINDOW_UNAVAILABLE`.
- Tomorrow before publication returns `available:false`, empty prices and null current/window. An upstream failure with no cache returns 503 `UPSTREAM_UNAVAILABLE`; a failed refresh with cache returns `stale:true`. Cached fresh data is `stale:false`. News is stale if any selected source failed its last refresh; `updatedAt` is the oldest last successful refresh among selected sources. Empty filtered results are valid.
- News source and topic query values are single IDs; limit is 1–100. Opaque cursors encode `(publishedAt,id)`, ordered descending. Invalid cursors return 400. Source IDs: `err-en`, `err-et`, `postimees`, `delfi`, `bbc`. Topic IDs: `estonia`, `world`, `business`, `technology`, `sports`, `culture`, `science`, `health`. Unknown topic classifications are null. Empty preference arrays are allowed. Hidden panels are omitted from layout; duplicates are rejected.
- Weather returns the next 24 hourly entries from the current hour and seven calendar days. `description` uses the signed-in user's language (Estonian for guests); WMO codes stay language independent. City IDs use ASCII (`parnu`, `voru`, `kardla`, `polva`, `johvi`). A preference update sends `city` as the complete canonical City object; coordinates/name must match `/cities`.
- Markets accepts at most ten uppercase symbols and removes duplicates. Symbols without fresh or cached data are omitted, and the response is stale when any requested symbol failed. If none can be supplied, returns 503. Sparklines contain actual observed prices from persistent quote history (up to 24); a new symbol may have one observation. Global USD tickers use Finnhub or Alpha Vantage; Nasdaq Baltic quotes are delayed and EUR. The default watchlist is `TAL1T,LHV1T,CPA1T`, which are present in the verified share table. `EEG1T` is accepted as input but was absent from that table at verification time.
- Frankfurter currency `changePct` compares the returned reference date to the preceding available business-day reference, not the preceding calendar day. Currency order: USD, GBP, SEK, NOK, PLN.
- Global market metadata uses the provider's profile when available; a symbol remains its own display name and exchange is `Unknown` when metadata is unavailable. Provider deferrals count as failed refreshes for `stale`. Alpha Vantage daily-quota notices pause that provider until the next UTC day.
- Passwords: 10–72 UTF-8 bytes. Sessions use opaque random tokens, HMAC digests in the database, 30-day expiry by default, httpOnly/SameSite=Lax cookies, Secure in production. Send `credentials: 'include'`. Mutations with an Origin header require the configured Vite origin (CSRF protection). Registration also signs in. Errors never expose stack traces. Authentication attempts are rate limited.
- Mock mode is explicit, uses a separate SQLite database, and is rejected in production. The same routes, validation, authentication and persistence run; only upstream responses are fixtures. It never substitutes fixtures into a live backend.
- Prisma cannot choose a datasource provider from a URL directly. Backend database commands select SQLite/PostgreSQL from `DATABASE_URL`, generate the provider-specific schema/client, and use matching committed migrations. Application code and seed data are shared. Switching an existing database does not transfer its rows.

## Upstream verification

Direct HTTP probes are reproducible with `cd backend && npm run verify:upstreams`; the checked report is in `backend/verification/upstreams.json`. Checked 2026-11-29: Open-Meteo, Elering (15-minute data), Frankfurter, ERR English/Estonian, Postimees, BBC and Nasdaq Baltic returned HTTP 200. Finnhub returned the expected 401 without credentials; Alpha Vantage's IBM demo returned a real quote. Authenticated global ticker verification requires a supplied key.

Delfi's legacy `/misc/export/rss.php` returns 404. Its verified HTTP 200 replacement is `https://api.delfi.ee/content-api-feed-exporter/v1/xml?channel[]=077cde60-2055-11ec-9724-0242c0a88502`; the source ID remains `delfi`.

Primary references: [Open-Meteo](https://open-meteo.com/en/docs), [Elering](https://dashboard.elering.ee/api), [Frankfurter](https://frankfurter.dev/), [Nasdaq Baltic shares](https://nasdaqbaltic.com/statistics/en/shares), [Statistics Estonia name-day calendar](https://www.stat.ee/nimed/NIMEPAEVAD), [Prisma datasource reference](https://docs.prisma.io/docs/orm/reference/prisma-schema-reference).

# Frontend readiness: capability inventory (v27 additive)

## Pi proxy representation support — agent7.2.10

Specified before implementation. The protected loopback agent forwards `GET /api/v1/capabilities` for its current device, including an unpaired device. Supported query parameters and JSON bodies are exactly the cloud contract above. A foreign `deviceId` query is rejected locally with403 `DEVICE_SCOPE_FORBIDDEN`; the cloud verifies an explicit organization. The existing loopback Host/Origin/local-token controls apply. No cloud device token is exposed to the browser.

On the agent's already permitted JSON routes, an explicit `Accept: application/vnd.hommik.v2+json` is forwarded and the selected response Content-Type is preserved. `Content-Type: application/vnd.hommik.v2+json` is forwarded for canonical Money bodies, including device feedback, with the existing required display-generation header. Accept-Language and query parameters are preserved for these requests. A read or write captures the local device id/token/generation/pairing state and cache epoch. A changed context returns409 `OWNERSHIP_CHANGED`, without delivering or storing the old response or clearing a replacement owner's state. Mutation retries remain disabled.

Capabilities and canonical requests use the online transport and are never saved in the agent cache. Upstream JSON error status/body and Retry-After are forwarded. A network failure returns the existing sanitized503 `{error:{code:"LOCAL_REQUEST_FAILED",message:"The local device service could not complete this request."}}`; a legacy cached DTO is never substituted for a canonical response. Existing native feed/media routes provide the documented offline rendering protocol. The proxy continues to enforce its device-route allowlist.

When a cloud capability request selects a device, its200 response includes `X-Hommik-Generation: <nonnegative integer>` from the verified device snapshot. The cloud checks generation/owner again before responding; a concurrent ownership change returns409 `OWNERSHIP_CHANGED`. The agent validates the returned device context and generation. An upstream ownership mismatch invalidates the old local owner cache; it never serves a cached capability decision. JSON capability shapes remain exactly as declared below. Exact native/canonical/unpaired/error/proxy-body fixtures: `backend/src/mocks/data/v27-proxy.json`. This is a source protocol update, without an OTA rollout or hardware operation.

Specified before implementation. `GET /api/v1/capabilities?region=EE&deviceId=&orgId=&cursor=&pageSize=50` accepts anonymous sessions, cookie sessions or the current device bearer credential. `region` is an uppercase country ISO2, default `EE`; it selects product coverage, without geolocating an IP or changing electricity's EE market. `pageSize` is1–200. Unknown countries return404 `COUNTRY_NOT_FOUND`; malformed input returns400. A cookie user may select only their own `deviceId`. A device may select only itself. An explicit `orgId` requires the existing verified active membership and, with a device, its current-generation assignment. Scope violations use403 `FLAG_CONTEXT_FORBIDDEN` /400 `FLAG_CONTEXT_MISMATCH`. No caller can select another user or elevate a role.

The exact native JSON shape is below (`UiText` has required nonempty `et,en,ru,lv,lt,fi` strings; ISO timestamps include an offset). Every field is required unless marked nullable. Canonical Accept wraps this same data in the existing Resource envelope. Canonical `lang`/`tz` controls and Accept-Language select `localized`; all six source translations remain available in `name`/`message`. `admin.console` and classifier administration require the verified site administrator role; organization membership alone does not grant it.

```ts
type CapabilityReasonCode =
  | "SIGN_IN_REQUIRED"
  | "ADMIN_REQUIRED"
  | "DEVICE_REQUIRED"
  | "PAIRING_REQUIRED"
  | "ORGANIZATION_REQUIRED"
  | "REGION_UNSUPPORTED"
  | "MISSING_KEY"
  | "CONFIGURATION_REQUIRED"
  | "LICENSE_REQUIRED"
  | "FEATURE_DISABLED"
  | "ROLLOUT_EXCLUDED"
  | "FLAGS_UNAVAILABLE"
  | "ACCOUNT_DISABLED"
  | "CONNECTION_REQUIRED"
  | "DEPENDENCY_UNAVAILABLE"
  | "HARDWARE_UNKNOWN"
  | "HARDWARE_NOT_DETECTED"
  | "PLAN_NOT_INCLUDED"
  | "NOT_IMPLEMENTED";
type CapabilityReason = {
  code: CapabilityReasonCode;
  message: UiText;
  missing: string[];
};
type Capability = {
  id: string;
  name: UiText;
  localized: { name: string; reason: string | null };
  available: boolean;
  reasons: CapabilityReason[];
  flag: FlagDecision | null; // exact existing flag decision, no configuration secrets
  requires: {
    auth: "none" | "user" | "admin" | "device" | "paired-device";
    organization: boolean;
    regions: string[] | null;
    allOf: string[];
    anyOf: string[];
    connection: "home" | null;
    hardware: "backlight" | "touch" | null;
    clientCheck: "speechSynthesis" | null;
  };
};
type Capabilities = {
  context: {
    kind: "anonymous" | "user" | "device";
    userId: string | null;
    deviceId: string | null;
    orgId: string | null;
    region: string;
    regionSource: "default" | "request";
    paired: boolean | null;
    plan: { id: null; status: "not_implemented" };
    hardware: {
      state: "unknown";
      lastReportedAt: string | null;
      capabilities: null;
    };
  };
  items: Capability[];
  nextCursor: string | null;
  limits: {
    maxDevices: { state: "unlimited"; value: null; unit: "devices" };
    photoStorage: { state: "unavailable"; value: 0; unit: "bytes" };
    apiRate: {
      maxRequests: number;
      windowSeconds: 900;
      scope: "ip" | "user" | "device";
    };
    writeRate: {
      maxRequests: number;
      windowSeconds: 60;
      scope: "ip" | "user" | "device";
    };
    requestBodyBytes: 65536;
  };
  updatedAt: string;
  stale: boolean;
  source: {
    id: "hommik:capabilities";
    type: "derived" | "mock";
    observedAt: string | null;
  };
};
```

`available` is true exactly when `reasons` is empty. The inventory includes every registered feature flag plus the account/household/automation/device/global-market capabilities and explicitly unsupported product modules in `backend/src/api/capabilities-policy.json`. Dependencies, selected country, verified scope, provider prerequisites and actual home connection readiness all contribute reasons. `missing` contains only public prerequisite identifiers: variable names, capability ids, supported ISO2 codes or hardware ids, never values, tokens, URLs or provider errors. Feature-flag storage failure closes availability and sets `stale:true`. These decisions describe eligibility/configuration, not a guarantee of upstream freshness; the corresponding data endpoint's section/error/freshness fields remain authoritative. No upstream network call, payment, hardware action or notification is triggered by this endpoint.

Current billing entitlements, photo storage, dedicated solar/loan setup, support/RMA/referral APIs and organization management APIs are absent. They return `NOT_IMPLEMENTED`; there is no invented subscription or paid tier. `PLAN_NOT_INCLUDED` is reserved for a future real entitlement adapter and is represented only by an explicit fixture. Device count has no configured product cap (`unlimited`); this does not remove request limits. Limits come from the same API/user/write configuration used by middleware; specialized endpoint limits still apply. The heartbeat currently carries no backlight/touch capability report, so hardware is explicitly unknown, never inferred from temperature, screen dimensions or a recent heartbeat. `HARDWARE_NOT_DETECTED` is reserved for a future negative hardware report. Browser narration requires the indicated local `speechSynthesis` probe.

Results are sorted by capability id. Cursors expire after10minutes and bind the authenticated principal/session, selected user-owned device, verified organization, region, locale and complete capability/limit snapshot. Changed policy/configuration/connection state yields400 `CURSOR_EXPIRED`, matching the existing catalogue cursor convention; malformed cursors yield400 `INVALID_CURSOR`. Reads use `Cache-Control: private, no-store` and vary by authorization/cookies/Accept-Language. Hardware `lastReportedAt` stays null until actual hardware capability telemetry exists. Exact complete-inventory and scope/unconfigured/disabled/region/hardware/future-plan fixtures are in `backend/src/mocks/data/v27-capabilities.json`. `dev:mock` uses the same scoped evaluator with explicitly seeded mock flags and reports `source.type:"mock"`; real mode never imports capability fixtures as a fallback.
