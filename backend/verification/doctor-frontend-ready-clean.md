| Check | Status | Detail | Fix |
|---|---|---|---|
| Node | ok | v24.21.0 | Install Node >=20.19 |
| Required environment | ok | DATABASE_URL/default; SESSION_SECRET >=32 characters | — |
| Free disk | ok | 8.39 GiB | Free 2 GiB before bulk GTFS import; retain the main database |
| Database + migration checksums | ok | ok | npm run db:migrate; check DATABASE_URL and disk space |
| Schema structure | ok | Every Prisma model/table column is readable | — |
| Migration indexes | ok | 182 migration-defined indexes present | Inspect schema drift; apply a corrective migration without resetting user data |
| Forecast Python | ok | Python 3.12.16 | npm run setup from the repository root |
| Dependency versions | ok | Installed production dependencies satisfy package.json | npm install in backend, then npm run db:generate |
| Backend port 3331 | ok | Listening | Run npm run dev:all from the repository root |
| Frontend proxy | warn | Frontend package is not checked out; API-only development | Have its owner check out the frontend when needed |
| Feature tartunlp-tts | warn | disabled | Optional: set TARTU_TTS_USE_APPROVED |
| Feature tartunlp-translation | ok | enabled | — |
| Feature argos-translation | warn | disabled | Optional: set TRANSLATION_LOCAL_URL, TRANSLATION_SERVICE_TOKEN |
| Feature forecast | ok | enabled | — |
| Feature finnhub | warn | disabled | Optional: set FINNHUB_KEY |
| Feature alpha-vantage | warn | disabled | Optional: set ALPHAVANTAGE_KEY |
| Feature twelve-data | warn | disabled | Optional: set TWELVE_DATA_KEY, TWELVE_DATA_EXTERNAL_DISPLAY_APPROVED |
| Feature firms | warn | disabled | Optional: set FIRMS_MAP_KEY |
| Feature ais | warn | disabled | Optional: set AISSTREAM_KEY |
| Feature opensky | warn | disabled | Optional: set OPENSKY_LICENSED |
| Feature entsoe | warn | disabled | Optional: set ENTSOE_TOKEN |
| Feature fingrid | warn | disabled | Optional: set FINGRID_API_KEY |
| Feature email | warn | disabled | Optional: set SMTP_HOST, SMTP_FROM |
| Feature web-push | warn | disabled | Optional: set VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT |
| Feature smart-home | ok | enabled | — |
| Feature google-calendar | warn | disabled | Optional: set GOOGLE_CALENDAR_CLIENT_ID, GOOGLE_CALENDAR_CLIENT_SECRET |
| Feature outlook-calendar | warn | disabled | Optional: set OUTLOOK_CLIENT_ID, OUTLOOK_CLIENT_SECRET |
| Source RSS official-health | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS delfi-ru | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS the-hindu | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS cna | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS buenosaires | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS abc-australia | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS err-en | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS postimees-ru | ok | HTTP 206 | — |
| Source RSS err-et | ok | HTTP 200 | — |
| Source RSS delfi | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS bbc | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS err-ru | ok | HTTP 206 | — |
| Source RSS aljazeera | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS dw | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS france24 | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS npr | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS ars | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS verge | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS bbc-business | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source weather | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source RSS postimees | ok | HTTP 206 | — |
| Source RSS guardian | ok | HTTP 206 | — |
| Source USGS | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source electricity | ok | HTTP 200 | — |
| Source currency | ok | HTTP 206 | — |
| Source RSS official-government | ok | HTTP 200 | — |
| Source GDELT | ok | HTTP 206 | — |
| Source RSS allafrica | ok | HTTP 206 | — |
| Source RSS mercopress | ok | HTTP 200 | — |
| Source Estonian warnings | ok | HTTP 200 | — |
| Source EONET | ok | HTTP 200 | — |
| Source GDACS | ok | HTTP 200 | — |
| Source Meteoalarm | ok | HTTP 200 | — |
| Source FIRMS documentation | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source AIS documentation | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source OpenSky terms | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Baltic grid | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Countries | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source World Bank | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Statistics Estonia | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Travel advisory | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source ECB | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Fed | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source BoE | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Eurostat | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Manifold | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Polymarket | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source National GTFS (range) | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Radar | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Air quality | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Aurora | warn | Unreachable within 8s | Check provider/network; API must remain available |
| Source Forecast service | ok | HTTP 200 | — |
| Source Tallinn transit | ok | HTTP 200 | — |
| Source Roads | ok | HTTP 206 | — |
| Source Airport | ok | HTTP 200 | — |
