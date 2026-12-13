# Frontend progress

Owner: Claude (frontend). Branch: `claude/frontend-all`. Updated after every step.

## How commits are made
The shared working tree stays on Codex's branch (`codex/frontend-ready`). Frontend commits are written to
`claude/frontend-all` with a temporary git index, so Codex's checkout, index and uncommitted work are never touched.
To check the branch out: `git worktree add ../hommik-frontend claude/frontend-all`.

## Status

| # | Item | State |
|---|------|-------|
| 0.0 | Baseline: the existing app committed | done (`f3ee2cb`) |
| 0.1 | Generated client installed, `HommikProvider` in place | done |
| 0.2 | Hand-written `src/api/*` replaced by generated operations/types; both live streams on `createHommikStream` | done (checked on a private `dev:mock`: every route, signed in and out, no console errors) |
| 0.3 | Review fixes: `/turud` page height, news column fallback, empty portfolio line, `/riik/EE` self blocks and per-story news, Russian day label, 12-hour time inputs, legend case, dashboard `<h1>`, 44px controls, 7-day forecast and accuracy in s/kWh, best days in date order | done (verified on the private backend) |
| 0.4 | Never blank: public reads persisted to IndexedDB (24 h, discarded on a new contract/build), offline banner, dashboard falls back to default layout, error notes per error code with code + request id, skeleton gets a note and retry after 10 s, no horizontal scroll at 320px | done (backend stopped: dashboard, /elekter, /turud, /uudised, /signaalid, /liikumine all show their saved copy) |
| 1.1 | Navigation in five sections with sub-tabs (Avaleht · Uudised · Kaart · Turud · Kodu), account menu, phone bottom bar + "Rohkem" sheet | done |
| 1.2 | Top bar: date, name day, next holiday, search, bell, payable price now, weather, language, theme, account | done |
| 1.3 | Global search: pages and commands matched locally (theme, language, price mode, sign-out with confirmation), stories grouped per story, stocks, countries, stops; keyboard, recent searches | done (household items need backend request 23) |
| 1.4 | Error boundary per page (keyed by path, also catches a missing chunk after an update) and per panel | done |
| 2.1 | Forgot password (`/unustasin-parooli`), reset (`/taasta-parool`), email verification (`/kinnita-email`), resend from settings for unverified accounts | done; error paths checked live. The success paths need email, which `dev:mock` switches off (`MOCK_MODE` → `NOT_CONFIGURED`), so they were not run end to end |
| 3.1 | Story detail on /uudised: one version per outlet (6, then all), sentences from the sources with outlet links and language, coverage (who, when, headlines, publisher regions, ODbL credit), no ranking | done |
| 3.2 | Machine-translated headlines ("Masintõlge", engine credit, show original), "Ametlik allikas" marker, "See on vale" report on every article (one request id per report, 20/h message), release notes `/mis-on-uut` | done; report and releases checked live. Translations fall back to originals in `dev:mock` (provider `NOT_CONFIGURED`), so the translated state was not seen live |
| 3.3 | Briefing audio: hosted Estonian narration (polls while pending, plays only on press, TartuNLP credit and notice); browser speech in Estonian only when the server allows the fallback | done; in `dev:mock` audio is unavailable and the block says so |
| 3.4 | Civic, today in history, week in brief | blocked: backend requests 9, 10 |
| 4.1 | Map: feature count per active layer in the current view, readable timeline (empty buckets are a hairline, start/end times and peak) | done |
| 4.2 | Map: ships/flights via deck.gl with density at low zoom | to do; `dev:mock` has no ship or flight data, although `/layers` reports both as available (backend request 25) |
| 5.1 | Portfolio `/portfell` (Turud → Portfell, signed in): value, cost and result in EUR, per-holding price now, result and share, partial-totals note; add, edit and delete (with confirmation); onboarding uses the same form. Quantity and price accept a decimal comma (`type=number` rejected "2,10"); an unknown symbol (`INVALID_INSTRUMENT`) gets its own message | done (add/edit/delete, unknown symbol, sign-out redirect, 375px and dark mode checked live) |
| 5.2 | Alert rules: "Minu reeglid" on `/teavitused` lists every rule as a sentence (pause, delete, level, last checked) and adds keyword, country, map layer, stock price, power link and aurora rules; stock pages get "Hinnateavitus" prefilled with the current price. Electricity thresholds stay in the notification preferences, so they are not offered twice | done (all six kinds, pause, delete, unknown country, stock page checked live; rules show "not checked yet" because jobs are off in the test backend) |
| 0.5 | Contract catch-up (Codex Finalisation Parts 1–3, 2026-12-05): client refreshed; interface languages are et and en (Russian removed, as the contract now says); retired `/markets/compare`, `/signals/predictions`, `/transport/ferries` and `/transport/roads` removed from the UI; departures read the grouped `stopIds` shape; location defaults carry `homeAddress`/`addressStorageConsent`; translations go to et or en | done (every route signed in: no console errors, no failed API calls) |
| 0.6 | Signed out: every data route shows a welcome page from `/public/intro` with "Loo konto" / "Logi sisse"; the top bar keeps only date, language, theme and sign-in; no stream, prefetch or other read fires (they all returned 401 and showed "Allikas ei vasta praegu"). A failed session check (not a 401) shows a retryable error instead of treating the reader as signed out. Query cache is memory-only (README: "Keep the QueryClient in memory"; every read is account data, and the IndexedDB copy was not keyed by user, so a second reader on the same browser could briefly see the first one's data); old IndexedDB copies are deleted on start. Outdated leads on Signaalid and Liikumine fixed | done (guest routes, 375px, sign-in from the welcome page, `/auth/me` 503, signed-in smoke of every route) |
| 0.7 | Client 28.0.0 (Codex review fixes): alert rules read through the generated discriminated union (the type guards are gone); a layer rule takes its id from the backend's layer list | done (all rule kinds, portfolio, every route signed in; checked on a backend running the fixes) |
| 1.5 | Dev scenario + time-travel panel; crash reports | blocked: no `X-Hommik-Scenario` header or `POST /client-errors` (backend requests 2 and 4) |
| … | Phases 2–14 | to do |

## Device task (started 2026-12-08)

The display is a Raspberry Pi that is set up once with a phone and never touched again; later changes come from the
QR code in its corner. Contract v39–v47 (CONTRACT.md top sections) and client 28.0.0 (rebuilt: its `dist` was from
5 December and lacked every v39–v47 operation; `npm run build` in `packages/api-client` writes only the ignored
`dist`, then the frontend copy was reinstalled).

| Part | Item | State |
|---|---|---|
| 0 | Testing rules in `CLAUDE.md`; Vitest (`npm test`, `npm run test:related -- <file>`), Playwright smoke on a private stack (`npm run test:e2e`: throwaway `hommik_e2e_*` PostgreSQL database, mock backend, preview, free ports), bundle check (`npm run size`, budgets in `bundle-budgets.json`), `npm run check:part`; quiet `dot` reporters | done (smoke: 2 passed) |
| 1 | Setup screens on the display (no touch): /ekraan is its own entry (index.html picks it by path; no router, website shell or account pages; initial JS 169 → 135 KB gzip). Screens from the agent's `/local/setup/state` + `setup.state` stream (types generated from `device/openapi.setup.json`, `npm run generate:local`): starting; "1/2 Ühenda ekraan WiFi-ga" with the Wi-Fi QR (440 px of 720 portrait, 500 of 720 landscape), network name, fallback address, cable note and the last error in plain words; "Ühendan võrguga…"; "2/2 Seadista oma telefonis" with the setup QR, short code and "või ava <host>/alusta"; a renewed code cross-fades in and an expired one is never shown; "Seadistamine telefonis…" on `setup.opened`; the live draft preview (`draftPreview`, sections slide in); "Valmis" then the dashboard; "WiFi kadus – ühendan uuesti…" then the Wi-Fi code with the pairing kept. Removed: the on-screen Wi-Fi keyboard, the hidden long-press device menu, the old pairing-code screen, night tap-to-wake | done (12 smoke tests on the fixture states, 32 screenshots at 4 sizes, 6 unit tests; every state also run through Codex's `device:simulate --setup-state` via `scripts/display-sim.mjs`). "Lähtestamine…" and real connect stages wait for D1/D2 |
| 2 | Captive portal page: `frontend/portal/` (HTML, CSS, plain JS) built by `scripts/build-portal.mjs` at the end of every `vite build` into one self-contained `dist/portal/index.html` (14.6 KB; system fonts, no requests outside the portal origin, no cookies or storage, iOS 12 / Android WebView 70 syntax) plus `dist/portal/csp.txt`, the CSP with the inline style and script hashes. "Hommik · ekraan <id>", networks strongest first (one row per name, signal bars, lock, unsupported disabled), Värskenda, Peidetud võrk, password with show/hide and length check, Ühenda → progress → "Valmis! Vaata ekraani ja skanni teine QR-kood." when the hotspot goes away; errors in plain words (wrong password, no address, no internet/hotel login, unsupported security, rate limit) both after an attempt and on the fresh page a rejoining phone opens; Estonian with an English toggle | done (8 smoke tests with the real CSP enforced, 8 screenshots light/dark at 320 and 390 px; checked against the simulator's real portal: wrong password, restored portal, right password, hotspot off). Served by the agent once D7 is done |
| 3 | Phone setup: `/seo/:token` (the screen's QR) and `/alusta` (its short code, kept in the address as `?kood=` so the flow resumes after signing in), open to signed-out visitors. "Seadistad uut ekraani" with the model and size, editable name (a room chip names the screen unless a name was typed) and room chips Köök/Esik/Elutuba/Kontor. New account: `POST /setup/draft` → registration sending the `draftToken` → "Kinnita oma e-post" (polls `GET /me/setup/next`, resend) → the newly paired screen gets the name and room. Existing account: "Mul on konto" → sign in → back → "Kopeeri seaded ekraanilt …" / "Alusta puhtalt" → `POST /setup/claim` → name/room → orientation check ("Kas ekraanil olev pilt on õiget pidi?"; a wrong answer offers four rotations, each a v41 trial confirmed within 15 s or undone by the screen) → "Ekraan on valmis" with the corner-QR note and "Lisa avakuvale" (web app manifest with start `/seaded/seadmed`, Chrome's install prompt, the Share-menu instruction on iPhone). `SETUP_EXPIRED`/malformed → "Vaata ekraanilt uut koodi" (+ code entry); `SETUP_IN_USE` → "Seda ekraani seadistatakse juba teises telefonis". The old `/seo?code=` pairing page is gone (`/seo` → `/alusta`); the questionnaire for older accounts moved from `/alusta` to `/tere` | done (3 smoke tests on real setup sessions: claim with rename, rotation trial acknowledged as the device, second phone locked out, dead link, code entry into registration with the draft; screenshots light/dark). The mirror preview during registration comes with Part 9; "Ava ekraani seaded" opens Part 5's page |
| 4 | Corner QR + phone remote. **Wall:** the only QR code after setup, bottom right inside the burn-in shift, in a slot no scene runs under (portrait: the bottom row, the ticker ends before it; landscape: the side band moved to the right with the code at its foot), clear of the clock. Sized from the panel's real size: about 2.5 cm on the glass (222 px on the 7" 720×1280 panel), whole device pixels per module, light tile in both themes, 4-module quiet zone, level M, label "Muuda ekraani". Codes from `GET /devices/:id/remote-qr`; the next one is fetched in the last two minutes (`?next=1`) and swapped at the next scene boundary through the new single motion scheduler (`display/scheduler.ts`), 300 ms cross-fade (45 s fallback when no boundary comes); an expired code is never shown ("Ühendus puudub" instead). Dims with night mode, hidden when the screen is off. **Phone:** `/r/:token` is its own entry (107.9 KB gzip of 120): "Muuda ekraani · <nimi>", "Link kehtib veel N min" for scan-only sessions, attention items, "Praegu ekraanil" cards with "Loe telefonis", the scenes on a sketch of the screen (switch, drag or move buttons, smart/my order), speed, theme, live brightness, clock style, night schedule, Eesti/maailm balance, topics, sources (signed in), heatmaps, watchlist add/remove, city (signed in), favourite stops (remove), locked "Kalender, elekter, WiFi, pööramine ja konto – logi sisse" for scan-only sessions, "Ava ekraani kõik seaded" for owners. Every change: "Muudetud · Tühista / Ekraanil järgmisel vahetusel" (undo through `/remote/:id/undo`), changes sent one at a time; household-only/locked, expired codes and conflicts in words. Sign-in returns to the remote (`/login?next=`) | done (2 corner and 2 remote smoke tests on a real paired screen: size and place, rotation with a fake clock, expiry, change/undo/reorder verified on the backend, full session, household-only, expired; screenshots). Waiting on D4 (attention line on the wall), D9 ("Näita vähem sellist"), D10 (separate household-only and 24 h lock messages), D11 (catalogues and stops for scan-only sessions); the stop map is Part 8 |
| 5 | Full device settings `/seaded/seadmed/:id` (owner and household, signed in; the device list now opens it, the old inline editor is gone): name and room; everything from the remote (the same `ProfileEditor`, saved with `PATCH /me/devices/:id { profile }`, "Salvestatud · Ekraanil järgmisel vahetusel"); the screen: performance (auto/full/lite), orientation as a 15-second trial ("Kas pilt on nüüd õiget pidi?", undone by the screen unless confirmed), "Tuvasta", "Muuda WiFi-t", "Taaskäivita"; "QR-kood ekraanil": who may change it by scanning (everyone/household only/lock 24 h), notifications (off/daily/every change), 30-day scans and changes, change history with "Taasta"; unpair (one confirmation) and factory reset (two: the server's 30-second confirmation id). Every command shows "Saadetud…" → done or "Ekraan ei vasta". The remote's full session shows the same extras (loaded only for full sessions) | done (2 smoke tests on a real paired screen: theme, access mode and notifications saved, a QR change restored from the history, identify acknowledged as the screen, a silent restart, rotation trial acknowledged and confirmed, factory reset after two confirmations; screenshot) |
| 6 | Clock: one `<Clock>` (`src/clock/`) for the wall band, night mode and the website header (signed in, with the account's 12/24-hour choice). Split-flap (default; the colon is a narrow separator), digital, or a minimal analog face (second hand only with seconds on); 24-hour, tabular numerals; portrait digits about 120 px tall on their own row, landscape inside the 420 px side band. Context line from the feed's `clock`: "kolmapäev, 9. detsember · nädal 50 · Nimepäev: …" and the next event ("Hambaarst 14:30 · 2 h 10 min pärast", "kestab veel 20 min"), secondary time zones. Server time: every reply with `X-Server-Time-Ms` and `GET /time` give a sample; the offset is the median of the last five with round trips under 1 s (feed `clockCorrectionMs` until then); re-synced every 10 min, on becoming visible and after a wake. Hidden ("Kell sünkroniseerub…") until the agent's `timeSynced`. One ticker re-aims a `setTimeout` at each minute (each second only with seconds on); only subscribers re-render — the global minute prop is gone (scenes subscribe themselves, night mode and the price slot re-render only when they change). The minute flip runs through the wall's single scheduler | done (3 smoke tests: hidden until synced, a device clock two hours off shows server time, exact flip at :00 and the spring DST jump 02:59 → 04:00; 6 unit tests for the offset and the ticker) |
| 7 | Calendar: `/seaded/kalender` (signed in; in the account menu; Google's authorization returns here with `?connection=`). "Kleebi kalendri link" (default, "töötab alati") with a three-step illustrated guide, an instant link check (https/webcal, a Google web page instead of its iCal address), "Testi" showing the next five events before saving, the privacy line; "Ühenda Google'iga" only when the provider list says it is available. Per calendar: name, colour, sharing with the household, "Kõik detailid / Ainult pealkiri (default) / Ainult „hõivatud“ / Peida" on the wall, on/off, test, remove, and "Ühenda uuesti" when a connection needs renewing (replaces it). Not reachable from a QR view session. Shared agenda list (`calendar/AgendaList`) on the household page and in the wall's day scene: today and tomorrow, all-day first, one colour per calendar owner, the running event highlighted, a quiet amber marker within 15 minutes, "Täna on kalender tühi", its own unavailable state. The old household calendar block and OAuth callback page are gone | done (2 smoke tests: guide, checks, test before save, title-only default, privacy change, remove, cancel leaves nothing, agenda on Kodu; 4 unit tests; screenshot). The wall's attention line for a broken connection waits for D4 |
| 8 | Map-based stop picking (`src/stops/`): MapLibre + PMTiles load only when the picker opens (prefetched in idle time where the picker can be opened), the backend's `/map/estonia.pmtiles` in Hommik's light and dark palettes (no labels: no glyph server; names are on cards and lists), visible attribution. Starts at the owner's city (home and 5/10-minute walking rings when the home address is stored with consent), at the chosen stops for a QR session, or Tallinn; "Kasuta minu asukohta". One search field for stops, addresses and places (grouped, arrow keys, Enter, Escape; In-ADS credit). Stops from `/transport/stops/viewport` as dots, clusters below zoom 14. A stop's card: name, code, lines with destinations, direction choices (the backend's "suunaga …" labels, an arrow when the bearing is known), the next three departures (refreshed), walking time for the owner; "Lisa lemmikuks" (each stop once with all lines or one line and direction, as the contract allows) → a numbered star. Beside the map (below it on phones): the chosen stops in order (drag or arrows, remove) and the departure board as the wall shows it. "Lähimad peatused" gives the same actions as a list. Used on `/liikumine` (now the ordered `/me/transport/favourites`; the old search, guest-only favourites and `/me/stops` writes are gone), in device settings and in the remote (scan-only sessions: stop search only) | done (2 smoke tests: search by keyboard, card, star, one line and direction, nearest stops, a second stop and order; a scan-only remote adds a stop to the screen's profile; 3 unit tests; screenshots). Dots by mode wait for D13; registration's picker needs D14 |
| 9 | Interactive registration `/registreeru` (`src/register/`, its own lazy chunk: 183.9 KB with the shell, map not included; the old form is gone and `/login` only signs in): the wall first, the account last. Beside the questions (above them on a phone) a live preview of the person's own wall from the draft's real data, portrait first with a rotate button, growing with the answers: the clock from the start, the weather once the city is answered, each chosen module sliding in with its real state (an empty or failed source shows the wall's own empty text), sections dragged into order right in the preview (arrows in the question for keyboards), the theme cross-fading, the clock cross-fading between styles, "Vaata öist vaadet". One question per screen, big tiles, "Jäta vahele", "Tagasi", a progress line, a 280 ms slide between questions (none with reduced motion) with focus on the new question. 1 "Kus sa elad?": city chips, search (an address that is not a city finds the nearest city), "Kasuta minu asukohta" (the nearest city is worked out on the phone; no coordinates leave it). 2 Kell/Ilm/Uudised/Elekter/Bussid/Kalender/Turud; later questions are only for the chosen modules. 3 Bussid: the map picker (search only, D14) → live departures. 4 Kalender: the iCal link tested through the draft → today's events (Google after the account). 5 Elekter: network company, package, monthly use → the real final price and its parts. 6 Uudised: topics and the Eesti/maailm balance (saved with the account, D15). 7 Kell ja välimus: clock style, theme, orientation, night view. 8 "Salvesta oma Hommik": name, email, password with the strength meter → `POST /auth/register` with the `draftToken` (the answers move into the account; clock style and news right after) → "Kinnita oma e-post" with "Saada uuesti", moving on by itself → website: "Sinu Hommik on valmis" with "Ühenda ekraan: ühenda see vooluvõrku ja skanni ekraanil olev QR-kood"; from a screen: back to its setup page (Part 3: email check, pairing, orientation), the phone showing a smaller mirror and "Vaata oma ekraani – see muutub kaasa" while the real wall changes along. Autosave: each answer goes to the draft at once (one request at a time; "Salvestan…", a failed save offers "Proovi uuesti"), the answers stay in the browser for resume, and an expired website draft (24 h) is replaced with the answers replayed. Fixed on the way: an existing account signing in from a screen's setup after starting a registration was taken to the new-account email check (which then renamed whatever paired screen the account had); it now always goes to "Millest alustame?" | done (4 smoke tests: every copied city and tariff saved through a real draft and compared with the account catalogues; the website flow with the preview checked at each step, reorder by arrows and by dragging, resume after a reload, the account's preferences, clock style and stops afterwards, finishing at the dashboard; from a screen: the wall reads the same draft with its own credential, the account returns to the setup page and waits for the email check; an existing account signing in claims the screen; 5 unit tests). The email link itself cannot be opened in the tests (D16); the test stack now raises the anonymous and per-user request limits and gives each helper-made account and screen its own client address. Screens reviewed at 390 and 1280 px, light and dark, portrait and landscape. The shared preview now gives the portrait clock its own row on the wall too (it overlapped the weather); the wall's draft-preview screenshots are refreshed with the visual run in Part 12 |
| 10 | One scene stage (`src/stage/`) for the wall and the overview's new "Praegu" rotation. **Preparation:** two layers that are never unmounted; the next scene is rendered in the hidden one in idle time (`scheduler.postTask` / `requestIdleCallback`) and counts as ready only when its fonts are loaded, its images downloaded and decoded (`img.decode()`), its headline and summary fitted (one of three sizes measured while hidden, lines clamped with an ellipsis, `text-wrap: balance` / `pretty`) and any lazily loaded part (the chart) has arrived. Not ready → the scene on screen stays; one that never gets ready (15 s) is passed over unseen. **Fixed slots:** the band, the corner QR and the ticker are outside the stage and never move in a switch. **Choreography** (`stage/choreography.ts`, transform and opacity only, `will-change` only during the switch): Rahulik ≈ 0.9 s (outgoing text rises 6 px and fades in 300 ms, images cross-fade in 700 ms, the incoming headline's lines rise 8 px in their own clipping boxes 50 ms apart, the summary 150 ms later, source and time last; another layout group leaves as one block); Tavaline and Kiire are shorter; lite is a 300 ms cross-fade (also when the backend's `performanceMode` says lite and the owner chose "auto"); reduced motion 200 ms. **Pacing:** `dwellMs`, with the progress line as one compositor `scaleX` animation. **One motion scheduler** (`motion/scheduler.ts`) for scene switches, the minute flip, every split-flap value and the corner QR swap (the old `claimMotion` budget is gone); the ticker pauses while any of them runs; minute re-renders wait for a quiet moment. **Queue:** the whole feed (new scenes, breaking news, profile changes from the remote) reaches the wall at a scene boundary, so the scene on screen is never re-rendered with new data; the next three images are preloaded (bounded cache); each scene shown goes to `now-showing`. **Main thread:** no React update during a switch (the counter, the reports and the next preparation follow 400 ms after it). **Stability:** hidden page → paused; back after longer than the scene's time → the next scene at once, nothing replayed. **Metrics:** frame times of the switches (p95, dropped %) go with every heartbeat. Optional slow photo zoom (1.00 → 1.03 over the scene, `?photoZoom=1`, off). **Ticker:** about 50 px/s, one CSS transform in whole-pixel steps, two copies (the second hidden from screen readers and inert), ends before the QR. **Touch:** a tap holds the scene for the idle time (30 s by default, with a countdown), a swipe or the arrow keys go to the next or previous scene; a step asked for mid-switch is taken right after it; the story and long-press option dialogs are gone. The wall's world event is the backend's static map image (no WebGL); text-only stories use larger type. **Overview:** "Praegu" rotates `/screen`'s `rotation` (stories and world events) on the same stage, with previous, pause and next buttons, and holds still under the pointer or keyboard focus | done (3 smoke tests: every scene revealed fully prepared, with no words still being measured and every image decoded; automatic switch, tap hold and resume, swipe and arrow keys, now-showing reported; at 4× CPU throttling, Long Animation Frames found 0–1 frames of at most 70 ms (about 17 ms unthrottled) overlapping 5 switches, where the first version had 2–4 of up to 167 ms; the overview rotation with its buttons. 6 unit tests: playlist, frame metrics, readiness hand-over. Screens reviewed mid-switch and after, portrait and landscape, which fixed a clipped chart legend, a cut front-page headline and the corner label in landscape). Not done here: a run on a Raspberry Pi 5 and the 2-minute videos (no device in this environment); the scene speed waits for D17 |
| 11 | Bundle size: separate entries checked through the build manifest (the wall reaches only its stage, the setup preview, the lazy electricity chart and English strings: no registration, settings, admin, markets or maps; the remote loads MapLibre only with the stop picker; MapLibre, the treemap and lightweight-charts stay out of every first load; no deck.gl). One charting library: the electricity chart is now plain SVG (stacked bars, night and cheapest-window bands, hour and price labels, the slot's receipt under the pointer, the bar growth), so Recharts is gone (its chunk was 108.3 KB gzip, the chart is now 3.0 KB) and lightweight-charts remains for stock charts. No Google, calendar-UI or animation libraries; one QR library (`qrcode-generator`). Fonts: Latin and Latin Extended subsets only, IBM Plex Sans 400/500/600 and Newsreader 500/600 (`font-light` now 400), the two first-screen files preloaded; the wall waits for fonts before a scene. Images: the backend's variants with width and height (the wall and the overview rotation); the overview's lead story still uses the publisher image (D18). Device cache: `public/display-sw.js`, a service worker for /ekraan only that keeps scene images in Cache Storage under the feed's `cacheBudgetMb`, least recently used out first (usage in the heartbeat waits for D19). CI: `.github/workflows/frontend.yml` runs typecheck, lint, i18n, unit tests, the build and the budget check, which fails the build when an entry is over | done (budgets: display 150.2, overview 166.9, registration 189.4, remote 114.7 KB gzip, portal 14.8 KB; all JS 1872 → 1845 KB gzip, fonts 730 → 380 KB in 20 files instead of 60; a smoke test for the image cache keeping and evicting) |
| 12 | Quality gate (end of the task). **Device flow:** covered on the private stack by the smoke tests (setup screens on every agent fixture state, captive portal, phone setup with real setup sessions, a second phone locked out, a dead link, registration from a screen with the wall reading the same draft, corner QR, remote, device settings); not run end to end in Codex's simulator, which refuses to start while `backend/.env` points at SQLite (owner to-do below), and the step after email verification needs D16. **Corner QR:** size, rotation with a fake clock, expiry, view-session limits, household-only, undo and "Taasta" are in the smoke tests; scanning with real phones at 30 and 50 cm is not possible here. **Wall at 720×1280, 1080×1920, 1280×800, 1920×1080:** `e2e/display.soak.ts` runs all four at once for 2 hours (see the result below); visual baselines at every size updated after review (the preview band, the stop button on the remote, a date-dependent calendar test result). **Registration** with a calendar link, a stop from the map and an electricity package: every step on real mock data, and the account has the city, panels, tariff, topics, theme, clock style, stop and calendar after sign-up. **Clock:** DST and a two-hour-wrong device clock (smoke tests). **Budgets** pass. **Lighthouse** on the signed-in overview (5 runs, Lighthouse 12.6.1): mobile performance 99, desktop 100, accessibility 100, best practices 100; layout shift was 0.48 (mobile) and 0.41 (desktop) and is now 0.02 and 0.006 (the "Praegu" block holds its place while loading, the header takes its signed-in shape while the session is checked, the medium font weight is preloaded) | done (2-hour soak at the four sizes at once: about 1,700 scene switches each, no console or page errors, heap after garbage collection 4.8 MB at 10 min and 5.5 MB at 120 min, DOM size following the scenes held (≈ 500 nodes, ≈ 3,500 with the electricity chart) without growth. Not done here: phones scanning the corner QR, a Raspberry Pi run, the 2-minute videos) |

Removed so far: the per-story "Loe telefonis" QR codes (scenes and story detail).

Known test-stack issue (open): in about one full smoke run in three, right after the registration test closes the
stop picker while its map tiles are still loading, every later API call through the private stack stops answering
(tests time out at 90 s). Not reproduced on demand: six rounds of the same steps on a fresh stack, and a full run on a
kept stack, all answered, with no connections left open. A failed run now saves `health.txt` (the backend probed
through the preview's proxy and directly) and the backend's last requests (`LOG_LEVEL=info`) next to its logs, to show
which side stops; it is either the `vite preview` proxy or the backend's map range serving (then a backend request).

### Backend and agent requests from the device task

- **D1 (agent)** While `connecting`, `/local/setup/state` should carry the SSID being joined and the stage
  (`associating` / `dhcp` / `internet`). The screen now says "Ühendan võrguga…" and lists the stages without
  marking one, because none is reported.
- **D2 (agent)** A reset marker in the local setup state (e.g. `resetting: true`) while the three-power-cycle reset
  wipes the device. The `power_cycle_reset` fixture is identical to a first-boot Wi-Fi setup, so "Lähtestamine…" cannot
  be shown.
- **D3 (simulator)** `device:simulate --setup-state` serves only `/local/setup/*`; `/local/status` (with
  `timeSynced`) would let the display run against it directly (`scripts/display-sim.mjs` derives one meanwhile). Its
  fixture claim links expire at 17:30 UTC on 2026-12-08, so `online_unclaimed` correctly shows "Uuendan koodi…".
- **D4 (backend)** Device feed `attention: { id, title }[]` (device-safe text, no fix path) for the line above the
  corner QR. Only `GET /remote/:deviceId` has attention items.
- **D5 (backend)** The display's interface language in the feed (e.g. `displayOptions.language`); the wall uses
  Estonian (or `?lang=en`) until then.
- **D7 (agent)** Serve the frontend bundle's `portal/index.html` at the portal's `/` (and to OS connectivity
  probes) with the CSP in `portal/csp.txt`, instead of the built-in page and `/portal/app.js`. Replace the
  `%HOMMIK_SCREEN%` placeholder in `data-screen` with the screen's short id (the hotspot suffix, e.g. `7A42`), so
  the header reads "Hommik · ekraan 7A42"; without it the header says "Hommik · ekraan".
- **D8 (simulator)** The setup simulator restarts its portal on a new random port after a failed attempt
  (`hotspotPort: 0`), so a page cannot reach the restored portal at the same address as on a Pi. A fixed port would
  let the whole retry be tested in one page.
- **D9 (backend)** `nowShowing` items carry only `{ sceneId, title, shownAt, phoneUrl }`; "Näita vähem sellist" needs
  the scene kind and, for news, the source and category (or a remote "less like this" action for a `sceneId`).
- **D10 (backend)** `household_only` and `locked_24h` both answer `403 REMOTE_LOCKED` with the same message, so the
  remote cannot say "Muutmine on ajutiselt lukus" (with until when) apart from the household-only text.
- **D11 (backend)** A scan-only session can read nothing but `/remote/:id` (every catalogue needs an account), so it
  cannot choose news sources, the weather city, add watchlist symbols by search, or see stop names and the stop map
  (`/transport/stops/viewport`, `/transport/stops/:id`). Either include the needed catalogues and stop names in
  `GET /remote/:deviceId` or accept the remote cookie on those reads (stops only, as with geo search).
- **D12 (backend)** `POST /me/calendars/:id/test` reads only enabled, saved connections, so testing a link before
  saving means saving it first (the settings save it off the wall and hide it until "Salvesta", and delete it on
  "Loobu"). A `POST /me/calendars/test { url }` that saves nothing, like the draft test, would be cleaner.
- **D13 (backend)** Stop features in `/transport/stops/viewport` carry no transport mode, so the map cannot colour
  dots by bus, tram, trolley and train (the stop card's line chips do). A `modes` array per stop feature would.
- **D14 (backend)** Registration drafts can search stops (`/onboarding/drafts/:id/geo/search`) but cannot read the
  map's stops or a stop's lines and departures (`/transport/stops/viewport` and `/transport/stops/:id` need an account
  or a paired screen), so the registration picker works by search only. Draft-scoped viewport and stop detail would
  give it the full map.
- **D6 (backend)** Draft preview: the chosen modules in order (`panels`) and the clock style. A `null` section cannot
  tell "not chosen" from "source failed", so the wall shows only sections with data.
- **D15 (backend)** Registration happens before there is an account, but `/cities`, `/catalog/news` and
  `/catalog/energy` need one. Registration therefore carries copies of the 15 cities (with coordinates, for "Kasuta
  minu asukohta" and address search) and the 12 network packages (`src/register/catalog.ts`); a smoke test saves every
  copy through a real draft and compares it with the account catalogues. The draft's news step cannot be used: it
  requires `sources`, and arrays replace the defaults in `normalizePreferences`, so a list the browser cannot read
  would freeze a stale whitelist into the account and an empty one means no news. The topics and the Eesti/maailm
  balance are saved to the account right after it is created, and the preview's headlines do not follow them meanwhile.
  Draft-scoped catalogues, or an optional `sources` in the draft news step meaning the default list, would fix both.
- **D18 (backend)** News articles (`/news`, `/screen` sections) carry only the publisher's `imageUrl`; the backend's resized
  variants exist only on device scenes and the `/screen` rotation. Articles with `images` variants (as scenes have)
  would let the overview's lead story use them too.
- **D19 (backend + agent)** The heartbeat has no field for the device image cache's use; the wall keeps it under
  `cacheBudgetMb` but cannot report it. An optional `imageCacheBytes` on `/local/heartbeat` and the device heartbeat
  would.
- **D17 (backend)** The feed does not carry the owner's scene speed (`DisplayProfile.speed`: calm, normal or fast);
  it only shortens `dwellMs`. The wall needs it for the switch choreography (Rahulik about 0.9 s, Tavaline, Kiire),
  so it uses Rahulik unless the kiosk's start URL says `?speed=`. A `displayOptions.speed` in the feed would do.
- **D16 (backend)** Mock mode never sends email (`emailAvailability()` is `NOT_CONFIGURED` whenever `MOCK_MODE` is
  on, even with `SMTP_HOST` set), and the private test stack must run in mock mode, so no test can open a real
  verification link. The smoke tests stand in for the backend's answer after the check (`GET /me/setup/next`), and the
  pairing that follows verification is not reached. Allowing SMTP to a loopback host in mock mode (or a test-only way
  to read the last verification link) would let the whole new-account device flow run end to end.

### Bundle after Part 11 (2026-12-09, `node scripts/bundle-report.mjs --md --chunks`)

Initial JavaScript (gzip) per entry: display 150.2 KB of 180, overview 166.9 of 250, registration 189.4 of 200 (before the stop map), phone remote 114.7 of 120 (before the stop map), captive portal 14.8 of 30 (raw). All emitted files, before → after: JavaScript 5098 → 4920 KB minified, 1872 → 1845 gzip, 1646 → 1631 brotli; CSS 135 → 130 KB minified (22 gzip both); fonts 730 → 380 KB (60 → 20 files).

<details><summary>Every chunk after Part 11</summary>

| File | Minified | gzip | brotli |
|---|---:|---:|---:|
| assets/dist-C7FaPZRU.js | 1200.6 KB | 605.3 KB | 548.5 KB |
| assets/maplibre-gl-CFVEVZal.js | 1086.1 KB | 298.0 KB | 244.6 KB |
| assets/countries-50m-DSKO3Yzx.js | 754.1 KB | 228.8 KB | 205.5 KB |
| assets/dist-B4vz-Bho.js | 431.6 KB | 222.8 KB | 203.7 KB |
| assets/Skeleton-Nc5Rsf-i.js | 335.1 KB | 101.4 KB | 88.0 KB |
| assets/StockPage-y3jaGJyR.js | 192.8 KB | 62.7 KB | 54.4 KB |
| assets/countries-D2hfQXB9.js | 124.1 KB | 46.5 KB | 38.1 KB |
| assets/main-BATxQ9HK.js | 125.2 KB | 37.3 KB | 32.3 KB |
| assets/newsreader-latin-600-normal-BilAgX29.woff | 29.8 KB | 29.5 KB | 29.4 KB |
| assets/newsreader-latin-500-normal-C7Oj-azt.woff | 29.7 KB | 29.3 KB | 29.2 KB |
| assets/SceneStage-MlcVt68L.js | 80.9 KB | 25.9 KB | 22.8 KB |
| assets/newsreader-latin-600-normal-CUm5IKeY.woff2 | 23.8 KB | 23.8 KB | 23.8 KB |
| assets/newsreader-latin-500-normal-BW7D5oAI.woff2 | 23.8 KB | 23.8 KB | 23.7 KB |
| assets/en-BuX2M4ql.js | 62.0 KB | 22.8 KB | 19.6 KB |
| assets/ibm-plex-sans-latin-600-normal-BGOKnPO6.woff2 | 20.4 KB | 20.4 KB | 20.4 KB |
| assets/ibm-plex-sans-latin-500-normal-BFLYOLbL.woff2 | 20.1 KB | 20.1 KB | 20.1 KB |
| assets/ibm-plex-sans-latin-400-normal-CdZtFfYS.woff2 | 19.2 KB | 19.2 KB | 19.2 KB |
| assets/ibm-plex-sans-latin-600-normal-ZykYOGKL.woff | 19.1 KB | 19.1 KB | 19.0 KB |
| assets/ibm-plex-sans-latin-500-normal-Dh0NORqx.woff | 18.9 KB | 19.0 KB | 18.9 KB |
| assets/newsreader-latin-ext-600-normal-CXkrj3Hx.woff | 19.0 KB | 19.0 KB | 18.9 KB |
| assets/newsreader-latin-ext-500-normal-BufsczQ_.woff | 18.9 KB | 18.9 KB | 18.8 KB |
| assets/display-4FKVpynI.js | 49.1 KB | 17.9 KB | 15.8 KB |
| assets/ibm-plex-sans-latin-400-normal-BU83cd9M.woff | 17.9 KB | 17.9 KB | 17.8 KB |
| assets/ibm-plex-sans-latin-ext-600-normal-dAZVOL-H.woff2 | 16.3 KB | 16.3 KB | 16.2 KB |
| assets/dist-DcnHkSa6.js | 48.3 KB | 16.1 KB | 14.6 KB |
| assets/ibm-plex-sans-latin-ext-500-normal-DprGrCew.woff2 | 16.0 KB | 16.0 KB | 16.0 KB |
| assets/StopPicker-Px88zYEP.js | 43.5 KB | 15.7 KB | 14.1 KB |
| assets/ibm-plex-sans-latin-ext-400-normal-BHf956ki.woff2 | 15.7 KB | 15.7 KB | 15.7 KB |
| assets/newsreader-latin-ext-600-normal-DvJz-hQl.woff2 | 14.7 KB | 14.7 KB | 14.7 KB |
| assets/newsreader-latin-ext-500-normal-BkNRcikf.woff2 | 14.7 KB | 14.7 KB | 14.7 KB |
| assets/ibm-plex-sans-latin-ext-500-normal-CgrnmiIU.woff | 14.2 KB | 14.2 KB | 14.1 KB |
| assets/ibm-plex-sans-latin-ext-600-normal-bp4QDljZ.woff | 14.2 KB | 14.2 KB | 14.1 KB |
| assets/ibm-plex-sans-latin-ext-400-normal-CyDjbWPV.woff | 13.9 KB | 13.9 KB | 13.8 KB |
| assets/Skeleton-BzXRW6Gg.css | 58.1 KB | 11.7 KB | 10.0 KB |
| assets/RegisterPage-uG1A6EEe.js | 34.1 KB | 11.4 KB | 10.3 KB |
| assets/maplibre-gl-Y3Rwdjno.css | 71.5 KB | 10.1 KB | 8.3 KB |
| assets/HomePage-BbFK7xAd.js | 22.2 KB | 6.1 KB | 5.4 KB |
| assets/AutomationPage-DrqEPSXy.js | 22.8 KB | 6.0 KB | 5.4 KB |
| assets/NewsPage-Dv-cgnmL.js | 17.6 KB | 5.9 KB | 5.3 KB |
| portal/index.html | 14.8 KB | 5.6 KB | 4.8 KB |
| assets/OnboardingPage-DbXZvQgJ.js | 15.6 KB | 5.5 KB | 5.0 KB |
| assets/WorldPage-CE-kwtEP.js | 14.2 KB | 5.1 KB | 4.6 KB |
| assets/ElectricityPage-BEQ1p7w0.js | 16.1 KB | 4.9 KB | 4.5 KB |
| assets/MapPage-CFO9dNv3.js | 12.1 KB | 4.9 KB | 4.4 KB |
| assets/SetupPages-BPR40Y2U.js | 9.7 KB | 3.5 KB | 3.2 KB |
| assets/ProfileEditor-BE8eiixe.js | 10.3 KB | 3.5 KB | 3.2 KB |
| assets/MarketsPage-1LznghiB.js | 9.3 KB | 3.5 KB | 3.2 KB |
| assets/AlertRules-zjPz-ica.js | 9.8 KB | 3.4 KB | 3.1 KB |
| assets/remote-BEAFs6e-.js | 8.0 KB | 3.4 KB | 3.0 KB |
| assets/Globe-CuXglIqb.js | 8.1 KB | 3.2 KB | 2.9 KB |
| assets/SettingsPage-BDGaThaD.js | 8.7 KB | 3.2 KB | 2.8 KB |
| assets/BalticPage-B5ZBhhdh.js | 8.6 KB | 3.2 KB | 2.9 KB |
| assets/WallPreview-DQ4d1w6z.js | 8.1 KB | 3.1 KB | 2.8 KB |
| assets/CountryPage-C4_Ic6jI.js | 8.7 KB | 3.0 KB | 2.7 KB |
| assets/ElectricityChart-BEZePf7Z.js | 6.9 KB | 3.0 KB | 2.7 KB |
| assets/CalendarConnect-B6lbcPiW.js | 7.0 KB | 2.5 KB | 2.3 KB |
| assets/EnergyStep-D5GqRKRL.js | 6.7 KB | 2.5 KB | 2.2 KB |
| assets/DeviceExtras-D6HaZGFf.js | 7.3 KB | 2.4 KB | 2.2 KB |
| assets/CalendarPage-BfooB8AE.js | 6.2 KB | 2.3 KB | 2.1 KB |
| assets/PortfolioPage-C1EICMxO.js | 7.4 KB | 2.3 KB | 2.1 KB |
| assets/TransportPage-DEaRQok3.js | 6.2 KB | 2.2 KB | 2.0 KB |
| assets/FeaturesStep-BzaE1V88.js | 5.0 KB | 2.1 KB | 1.9 KB |
| assets/DateField-CWhd-mHU.js | 4.8 KB | 2.1 KB | 1.9 KB |
| assets/DeviceSettingsPage-BG22hTpL.js | 4.1 KB | 1.8 KB | 1.7 KB |
| assets/DigestPage-DxeN_Od7.js | 5.3 KB | 1.8 KB | 1.6 KB |
| assets/AccountRecoveryPage-BUMTSop9.js | 5.0 KB | 1.7 KB | 1.5 KB |
| assets/LocationStep-zDLdgM1j.js | 3.7 KB | 1.7 KB | 1.5 KB |
| assets/MapStep-dqtTleKP.js | 3.4 KB | 1.7 KB | 1.5 KB |
| assets/useQueries-BXUs516O.js | 3.9 KB | 1.7 KB | 1.5 KB |
| assets/RotationCheck-BUjHVVob.js | 4.0 KB | 1.6 KB | 1.4 KB |
| assets/NewsStep-DiN84LNe.js | 4.2 KB | 1.6 KB | 1.4 KB |
| assets/StockSearch-xm1Q8358.js | 3.0 KB | 1.5 KB | 1.3 KB |
| assets/PreferencesEditor-y-uoveX4.js | 3.1 KB | 1.5 KB | 1.3 KB |
| assets/index-mVrjFZ8W.js | 2.7 KB | 1.4 KB | 1.2 KB |
| assets/Notifications-cR5az9eP.js | 3.3 KB | 1.3 KB | 1.2 KB |
| assets/NotificationsStep-D0gocSDJ.js | 3.4 KB | 1.3 KB | 1.2 KB |
| assets/MarketsStep-qaoahPgy.js | 2.9 KB | 1.3 KB | 1.2 KB |
| assets/fields-ja7Ef6iz.js | 2.5 KB | 1.3 KB | 1.2 KB |
| assets/HoldingForm-CI43KRb1.js | 2.4 KB | 1.2 KB | 1.0 KB |
| display-sw.js | 2.7 KB | 1.1 KB | 1.0 KB |
| assets/AuthPage-C5a6tqZs.js | 2.2 KB | 1.1 KB | 1.0 KB |
| assets/controls-DqF-2lnz.js | 2.6 KB | 1.1 KB | 1.0 KB |
| assets/fields-CJLzKw3j.js | 2.5 KB | 1.0 KB | 0.9 KB |
| assets/ReleasesPage-762RPx2l.js | 1.7 KB | 0.8 KB | 0.8 KB |
| assets/StopPickerDialog-BRkJ5HOx.js | 1.5 KB | 0.8 KB | 0.7 KB |
| index.html | 1.6 KB | 0.8 KB | 0.6 KB |
| assets/DevicesPage-DU-DjARX.js | 1.6 KB | 0.8 KB | 0.7 KB |
| assets/calendars-CduAviRl.js | 1.8 KB | 0.7 KB | 0.6 KB |
| assets/DisplayStep-BNDctV1-.js | 1.3 KB | 0.6 KB | 0.5 KB |
| assets/geo-B7reyKmP.js | 1.1 KB | 0.6 KB | 0.5 KB |
| assets/theme-CuDLqUMA.js | 1.0 KB | 0.6 KB | 0.5 KB |
| assets/PreviewProvider-Ckl4SduF.js | 0.7 KB | 0.4 KB | 0.4 KB |
| assets/SavedPage-wMHBHF2r.js | 0.8 KB | 0.4 KB | 0.4 KB |
| assets/devices-YaJAAWdG.js | 0.7 KB | 0.4 KB | 0.4 KB |
| assets/calendar-days-B0CgZz2m.js | 0.7 KB | 0.4 KB | 0.3 KB |
| assets/useOwnerPlace-D988xxVc.js | 0.6 KB | 0.4 KB | 0.3 KB |
| assets/api-DyNGKERh.js | 0.6 KB | 0.4 KB | 0.3 KB |
| assets/trash-2-CH5I1LMR.js | 0.5 KB | 0.3 KB | 0.3 KB |
| assets/locate-fixed-Bvblq7rx.js | 0.6 KB | 0.3 KB | 0.3 KB |
| assets/NotFoundPage-C7FEPa2L.js | 0.5 KB | 0.3 KB | 0.3 KB |
| assets/grip-vertical-DZUmvBhT.js | 0.5 KB | 0.3 KB | 0.3 KB |
| assets/context-pQAgWpoH.js | 0.4 KB | 0.3 KB | 0.2 KB |
| assets/arrow-left-CvYCH3c4.js | 0.3 KB | 0.3 KB | 0.2 KB |
| assets/arrow-up-Ckk-ycC1.js | 0.3 KB | 0.3 KB | 0.2 KB |
| assets/arrow-down-IJiPo6e0.js | 0.3 KB | 0.3 KB | 0.2 KB |
| assets/x-CYG-w2QQ.js | 0.3 KB | 0.3 KB | 0.3 KB |
| assets/SceneStage-Cv_sBWYX.css | 0.5 KB | 0.2 KB | 0.2 KB |
| assets/decompress-CFdD4kMH.js | 0.2 KB | 0.2 KB | 0.1 KB |
| assets/localise-BAJskJGM.js | 0.1 KB | 0.1 KB | 0.1 KB |
| assets/paths-CJfIyQER.js | 0.1 KB | 0.1 KB | 0.1 KB |
| assets/inert-DpQUchzN.js | 0.0 KB | 0.1 KB | 0.1 KB |

</details>

### Bundle before Part 11 (baseline build of 2026-12-08, `node scripts/bundle-report.mjs`)

Initial JavaScript (gzip) with today's single entry: display (/ekraan) 169.2 KB, overview (/) 156.9 KB,
registration (/registreeru) 159.4 KB, phone setup (/seo) 161.8 KB. Sizes in KB (1 KB = 1000 B).

<details><summary>Every chunk (JS and CSS), fonts by family and subset</summary>

| Chunk (source) | Minified | gzip | brotli |
|---|---:|---:|---:|
| dist-C7FaPZRU.js (@zxcvbn-ts/language-en/dist/index.mjs) | 1200.6 | 605.3 | 548.5 |
| maplibre-gl-D8zaxbra.js | 1072.7 | 294.2 | 241.6 |
| countries-50m-DSKO3Yzx.js (world-atlas/countries-50m.json) | 754.1 | 228.8 | 205.5 |
| dist-B4vz-Bho.js (@zxcvbn-ts/language-common/dist/index.mjs) | 431.6 | 222.8 | 203.7 |
| index-VqZiJIPx.js (index.html) | 517.1 | 156.9 | 133.4 |
| ElectricityChart-CcITnha3.js (src/panels/electricity/ElectricityChart.tsx) | 391.3 | 108.3 | 89.7 |
| StockPage-DdmIENyF.js (src/pages/StockPage.tsx) | 192.6 | 62.6 | 54.4 |
| countries-D2hfQXB9.js | 124.1 | 46.5 | 38.1 |
| en-BGGWRR8w.js (src/i18n/en.ts) | 49.1 | 18.7 | 16.0 |
| dist-DcnHkSa6.js (@zxcvbn-ts/core/dist/index.mjs) | 48.3 | 16.1 | 14.6 |
| index-DfX6RPx0.css | 63.1 | 12.0 | 10.2 |
| DisplayPage-DaFd-CqI.js (src/pages/DisplayPage.tsx) | 34.1 | 11.0 | 9.9 |
| maplibre-gl-Y3Rwdjno.css | 71.5 | 10.1 | 8.3 |
| HomePage-DfeUwBM8.js (src/pages/HomePage.tsx) | 30.2 | 7.9 | 7.0 |
| AutomationPage-4uOmkNgQ.js (src/pages/AutomationPage.tsx) | 22.6 | 5.9 | 5.4 |
| NewsPage-5ooGL4go.js (src/pages/NewsPage.tsx) | 17.0 | 5.5 | 5.0 |
| OnboardingPage-DhUvuOwX.js (src/pages/OnboardingPage.tsx) | 15.1 | 5.2 | 4.7 |
| WorldPage-D5wAFBLD.js (src/pages/WorldPage.tsx) | 14.1 | 5.1 | 4.6 |
| MapPage-B9OT-e5p.js (src/pages/MapPage.tsx) | 12.0 | 4.9 | 4.4 |
| ElectricityPage-CXjdXDMR.js (src/pages/ElectricityPage.tsx) | 16.0 | 4.9 | 4.4 |
| MarketsPage-BVognnyX.js (src/pages/MarketsPage.tsx) | 9.3 | 3.4 | 3.1 |
| AlertRules-Ct7_k5ss.js | 9.7 | 3.4 | 3.0 |
| Globe-DAh-Sbol.js (src/world/Globe.tsx) | 8.0 | 3.2 | 2.9 |
| BalticPage-b_6xJFhr.js (src/pages/BalticPage.tsx) | 8.4 | 3.1 | 2.8 |
| DeviceEditor-CcPnvrMO.js | 10.5 | 3.0 | 2.7 |
| SettingsPage-DiUBsHPn.js (src/pages/SettingsPage.tsx) | 8.1 | 3.0 | 2.7 |
| CountryPage-B5vOxv-9.js (src/pages/CountryPage.tsx) | 8.4 | 2.9 | 2.6 |
| TransportPage-CfuE8fCO.js (src/pages/TransportPage.tsx) | 7.1 | 2.6 | 2.3 |
| EnergyStep-DzgQepdE.js (src/onboarding/steps/EnergyStep.tsx) | 6.6 | 2.4 | 2.2 |
| DateField-DlJJWp0d.js | 5.8 | 2.4 | 2.1 |
| PortfolioPage-vxA3PpQv.js (src/pages/PortfolioPage.tsx) | 7.2 | 2.2 | 2.0 |
| FeaturesStep-Bq00JIyd.js (src/onboarding/steps/FeaturesStep.tsx) | 5.3 | 2.2 | 2.0 |
| LocationStep-BD9F_WPI.js (src/onboarding/steps/LocationStep.tsx) | 4.0 | 1.8 | 1.6 |
| DigestPage-BfM7pFOY.js (src/pages/DigestPage.tsx) | 5.1 | 1.7 | 1.6 |
| AccountRecoveryPage-BZ1KnSwk.js (src/pages/AccountRecoveryPage.tsx) | 4.8 | 1.6 | 1.4 |
| MapStep-C3wRTJ5M.js (src/onboarding/steps/MapStep.tsx) | 3.3 | 1.6 | 1.4 |
| NewsStep-CMt5b4YB.js (src/onboarding/steps/NewsStep.tsx) | 4.0 | 1.5 | 1.3 |
| StockSearch-Am-Oujqf.js | 2.9 | 1.5 | 1.3 |
| PreferencesEditor-CApIa0CL.js | 3.0 | 1.4 | 1.3 |
| AuthPage-BsX6z56J.js (src/pages/AuthPage.tsx) | 3.2 | 1.4 | 1.2 |
| PairPage-BVqIqH7O.js (src/pages/PairPage.tsx) | 2.7 | 1.3 | 1.1 |
| NotificationsStep-c_6x9Vwe.js (src/onboarding/steps/NotificationsStep.tsx) | 3.2 | 1.2 | 1.1 |
| Notifications-cYPZWTHk.js (src/notifications/Notifications.tsx) | 3.0 | 1.2 | 1.1 |
| MarketsStep-CiyoDNDL.js (src/onboarding/steps/MarketsStep.tsx) | 2.8 | 1.2 | 1.1 |
| DevicesPage-B83ZFa5p.js (src/pages/DevicesPage.tsx) | 3.1 | 1.2 | 1.0 |
| HoldingForm-Tx8BgP9l.js | 2.3 | 1.1 | 1.0 |
| fields-CFdgcQMQ.js | 2.2 | 1.1 | 1.0 |
| fields-Dyoi_Oph.js | 2.5 | 1.0 | 0.9 |
| ReleasesPage-C2Z6hOYC.js (src/pages/ReleasesPage.tsx) | 1.5 | 0.8 | 0.7 |
| geo-koCbtP7S.js | 1.1 | 0.6 | 0.5 |
| DisplayStep-DY_uUe8c.js (src/onboarding/steps/DisplayStep.tsx) | 1.2 | 0.5 | 0.4 |
| PreviewProvider-BawkoGVg.js | 0.7 | 0.4 | 0.4 |
| eye-off-CBUThWnR.js | 0.6 | 0.4 | 0.4 |
| SavedPage-Dh1TobVL.js (src/pages/SavedPage.tsx) | 0.6 | 0.4 | 0.3 |
| trash-2-BtSuAPIt.js | 0.5 | 0.4 | 0.3 |
| eye-BlGRwE6o.js | 0.4 | 0.3 | 0.3 |
| pause-C6QAaV4x.js | 0.4 | 0.3 | 0.2 |
| arrow-left-Xcph7aHR.js | 0.3 | 0.3 | 0.2 |
| arrow-down-BcXQLzGA.js | 0.3 | 0.3 | 0.2 |
| arrow-up-ChDBz_oN.js | 0.3 | 0.3 | 0.2 |
| play-CtnzxeQO.js | 0.3 | 0.3 | 0.2 |
| NotFoundPage-DKys_28U.js (src/pages/NotFoundPage.tsx) | 0.3 | 0.2 | 0.2 |
| useNow-D7yKzkXs.js | 0.2 | 0.2 | 0.2 |
| decompress-CFdD4kMH.js | 0.2 | 0.2 | 0.1 |
| localise-BAJskJGM.js | 0.1 | 0.1 | 0.1 |
| paths-C4xsVVtF.js | 0.1 | 0.1 | 0.1 |
| inert-DpQUchzN.js | 0.0 | 0.1 | 0.1 |

Fonts: 60 files, 730.0 KB on disk. By family/subset/format (all weights):
- newsreader-latin.woff: 2 files, 59.6 KB
- newsreader-latin.woff2: 2 files, 47.6 KB
- ibm-plex-sans-latin.woff2: 4 files, 79.9 KB
- ibm-plex-sans-latin.woff: 4 files, 75.1 KB
- newsreader-latin-ext.woff: 2 files, 37.9 KB
- ibm-plex-sans-latin-ext.woff2: 4 files, 64.3 KB
- newsreader-latin-ext.woff2: 2 files, 29.4 KB
- ibm-plex-sans-latin-ext.woff: 4 files, 56.4 KB
- ibm-plex-sans-cyrillic.woff2: 4 files, 42.3 KB
- ibm-plex-sans-cyrillic.woff: 4 files, 38.7 KB
- ibm-plex-sans-greek.woff2: 4 files, 32.2 KB
- ibm-plex-sans-cyrillic-ext.woff2: 4 files, 32.0 KB
- ibm-plex-sans-greek.woff: 4 files, 30.2 KB
- newsreader-vietnamese.woff: 2 files, 14.1 KB
- ibm-plex-sans-cyrillic-ext.woff: 4 files, 27.6 KB
- ibm-plex-sans-vietnamese.woff2: 4 files, 27.0 KB
- ibm-plex-sans-vietnamese.woff: 4 files, 25.0 KB
- newsreader-vietnamese.woff2: 2 files, 11.0 KB

</details>

## Decisions
- **No branch switching.** See "How commits are made".
- **Availability source.** `GET /capabilities` does not exist. Until it does, `GET /me/feature-flags` (signed in) and each
  endpoint's own `available`/`reason` fields decide what is shown. Unavailable features render disabled with the reason.
- **Types.** Components keep their local type names, but every name is an alias of `components['schemas'][...]` or an
  operation response from `@hommik/api-client`. No shape is written by hand.
- **Languages.** The brief asks for et, en, ru, lv, lt, fi. The backend presents text in et/en/ru only
  (`/catalog/i18n`, authored release notes, broadcasts). UI strings will get lv/lt/fi files once the shell work is
  done; server text stays in the nearest supported language until the backend adds the others.

- **What is stored in the browser.** (Superseded 2026-12-05 by 0.6: nothing from the API is stored on disk.) Previously only public reads (news, weather, prices, markets, signals, transport, map
  catalogues, the guest default layout). Account data (preferences, saved items, household, devices, digest,
  notifications, automations) is never written to disk, as the API client README asks.
- **Installing the client.** `frontend/.npmrc` sets `install-links=true`, so `npm install` copies
  `@hommik/api-client` instead of linking it (a link pulled in a second React Query and blanked the app). Vite also
  dedupes React and React Query.

- **Navigation scope.** Only pages that exist are linked. Activity, subscription, support, developer, admin and
  organisation pages are not in the menu until their endpoints exist (backend requests 5, 12–16); `/raha` and
  `/paike` likewise (7, 8).

## Contract differences found by the migration (fixed in the frontend)
- Request fields with server defaults are typed as required, so the client now sends the documented defaults
  (automation rule `params`, calendar `householdId`/`displayOnDevices`, note `pinned`, reminder `enabled`,
  notification `emailEnabled`).
- Interconnector `status` can be `null` (shown as unknown); grid `observedAt` can be `null`.
- Map layer features carry typed `title/severity/source/startedAt/updatedAt` plus a `data` bag; the side panel now
  reads the original feature by id instead of MapLibre's flattened copy.
- Airport flights have only `destination` (no `origin` for arrivals).
- Portfolio currency is an enum, so the holding form uses a select.
- Alert rule `params` is `Record<string, unknown>` in OpenAPI. The frontend reads it with type guards against the
  shapes in CONTRACT.md (`notifications/ruleParams.ts`). The `aurora` rule type is in OpenAPI but its params are not in
  CONTRACT.md; the backend validates `{thresholdKp: 0–9}`, which the form uses. Backend request 26.

## Backend requests (not in CONTRACT.md / OpenAPI as of 2026-12-04)

**Update 2026-12-05:** client v27 (already installed) has endpoints for several of these, so they are no longer
blocked and move back into the frontend plan: 1 (`GET /capabilities`), 2 (`X-Hommik-Scenario` and `X-Hommik-Now`
headers), 3 (`GET /settings/schema`), 4 (`POST /client-errors`), 5 (`GET /me/activity`), part of 8 (`/me/loan`,
`/signals/euribor`, `/currency/history`, `/currency/convert`) and 11 (`/me/images`). Also present and not yet used:
price alerts (`/me/alerts`, `/me/alert-rules`), email/push/analytics settings, energy and forecast settings, reading
history, recommendations, trending news, weather compare/radar, transport vehicles/nearby/status, electricity
plan/stats/tariffs/cost/month, and the admin API. Still missing: 6, 7, 9, 10, 12–15, 16 (RMA/QA), 17–25.

These are needed by the brief but missing from the contract. The frontend does not invent their shapes.
1. `GET /capabilities` — one map of feature → `{available, reason, action}`.
2. `X-Hommik-Scenario` request header (normal/empty/stale/error/unavailable/slow) and a time-travel header for `dev:mock`.
3. `GET /settings/schema` — settings sections, help texts and gating.
4. `POST /client-errors` — frontend crash reports.
5. `GET /me/activity` — activity timeline.
6. Guest mode and guest → account merge.
7. Solar (`/paike`): panel setup, 3-day production forecast, accuracy.
8. Money (`/raha`): Euribor history, home-loan calculator, wages. (`/signals/macro` has CPI/policy rate only.)
9. Civic: Riigikogu sittings/votes, laws taking effect, tax deadlines. (`/calendar/holidays` covers school holidays.)
10. "Today in history" and "Week in brief" endpoints.
11. Photos for the household (upload, delete).
12. Subscription/billing (plans, Stripe test mode, invoices, referral and gift codes).
13. Support tickets, warranty lookup by serial, RMA.
14. Developer API keys, webhooks with delivery log, iCal feed URL.
15. Organisations (members, screen groups, announcements, rooms, playlists, moderation, billing).
16. Admin RMAs and production QA results per serial.
17. Region (EE/LV/LT/FI) as a preference, and server text in lv/lt/fi.
18. `npm run device:simulate --pair` for display testing.
19. The device agent's `/local/*` API (status, Wi-Fi, brightness, info) in OpenAPI, so its types can be generated too.
    Until then those few types stay in `frontend/src/display/agent.ts`.
20. Arrivals: an `origin` field on airport flights (only `destination` exists).
21. Data fixes seen in the review: `/presets` names are mojibake ("LÃ¤Ã¤nemeri"); wheat price in cents/bushel is
    labelled USD; English labels in Estonian responses (policy rate, flight status, ice-road state, Baltic incident
    titles); licence notes meant for operators are returned as user-facing text.
22. Electricity forecast: P10/P90 as final price (only the median has `finalCentsKwhP50`), so the 7-day band can
    show the payable price instead of the exchange price.
23. `/search` groups for household items (lists, notes, reminders) and settings.
24. CONTRACT.md says verification/reset links are logged in development when SMTP is absent; the backend does not
    log them, and mock mode disables email, so these flows cannot be completed locally. A development log line (or
    a mock mail outbox) would let the UI be tested end to end.
25. `/layers` reports flights and ships as `available: true` with no reasons although no key/licence is configured and
    no data arrives; the panel can only show the reason the API gives.

26. Document the `aurora` alert rule (`params:{thresholdKp:number}`) in CONTRACT.md, and give rule `params` a
    discriminated OpenAPI schema so the client types it.

## Cleanup queued for phase 14
- Guest-only code that 0.6 made unreachable: local news filters (`news/filters.ts` `isLocal`), local favourite stops on
  `/liikumine`, the onboarding guest draft (`clearGuestDraft`), `RequireAuth` wrappers now covered by the shell gate.

## Review of 2026-12-05 (sent to Codex)
A bug review of the running app produced six backend items (English text in Estonian responses, contradicting mock
market data, a broken mock news story, a 47-symbol default watchlist, error scenarios breaking `/auth/me`, untyped
alert-rule params and an unbumped client version). Codex fixed all six and released client 28.0.0. Its sandbox could not
write to `.git`, so its six commits came as a bundle; they are on branch `codex/review-fixes` (on top of
`codex/frontend-ready`), and the same changes are uncommitted in the shared working tree. Backend requests 21 (text
parts), 24 (links are now logged in mock), 25 (ships and flights now have data) and 26 are resolved.

## What the owner needs to do
- **backend/.env still has `DATABASE_URL=file:./dev.db`.** The backend is PostgreSQL-only now, so
  `npm run device:simulate` (and `dev`) refuse to start with it; `npm run setup` configures it. The frontend's
  scripts pass their own URLs and are not affected.
- **Codex's review fixes are not on its branch yet.** Fast-forward `codex/frontend-ready` to `codex/review-fixes`
  (`git merge --ff-only codex/review-fixes` while on `codex/frontend-ready`; the working tree already matches), or ask Codex to.
  The root `package-lock.json` still records api-client 27.0.0 (Codex left it, as outside its scope).
- **Offline copy.** The brief asks for the last good data in IndexedDB; the API client README now says to keep the cache in
  memory, and every read is account data. The frontend follows the README (item 0.6). If an offline copy is wanted, it
  needs a per-user, encrypted-or-cleared-on-sign-out design agreed first.
- **Languages.** The brief asks for six languages; CONTRACT.md (Finalisation Part 1) now limits the interface to et and en and
  disables Russian. The frontend follows the contract. If Russian (or lv/lt/fi) should come back, the contract has to change first.
- **Signed-out visitors.** Every data call now needs a session, so a guest sees only the intro and sign-in (see item 0.6).
