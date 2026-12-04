| Check                          | Status | Detail                                               | Fix                                                                            |
| ------------------------------ | ------ | ---------------------------------------------------- | ------------------------------------------------------------------------------ |
| Node                           | ok     | v24.21.0                                             | Install Node >=20.19                                                           |
| Required environment           | ok     | DATABASE_URL/default; SESSION_SECRET >=32 characters | —                                                                              |
| Free disk                      | ok     | 5.11 GiB                                             | Free 2 GiB before bulk GTFS import; retain the main database                   |
| Database + migration checksums | ok     | ok                                                   | npm run db:migrate; check DATABASE_URL and disk space                          |
| Schema structure               | ok     | Every Prisma model/table column is readable          | —                                                                              |
| Migration indexes              | ok     | 182 migration-defined indexes present                | Inspect schema drift; apply a corrective migration without resetting user data |
| Forecast Python                | ok     | Python 3.12.16                                       | npm run setup from the repository root                                         |
| Backend port 3001              | ok     | Listening                                            | Run npm run dev:all from the repository root                                   |
| Frontend proxy                 | ok     | http://127.0.0.1:3001                                | Set VITE_API_PROXY_TARGET=http://127.0.0.1:3001 and restart Vite               |
| Feature tartunlp-tts           | warn   | disabled                                             | Optional: set TARTU_TTS_USE_APPROVED                                           |
| Feature tartunlp-translation   | ok     | enabled                                              | —                                                                              |
| Feature argos-translation      | warn   | disabled                                             | Optional: set TRANSLATION_LOCAL_URL, TRANSLATION_SERVICE_TOKEN                 |
| Feature forecast               | ok     | enabled                                              | —                                                                              |
| Feature finnhub                | warn   | disabled                                             | Optional: set FINNHUB_KEY                                                      |
| Feature alpha-vantage          | warn   | disabled                                             | Optional: set ALPHAVANTAGE_KEY                                                 |
| Feature twelve-data            | warn   | disabled                                             | Optional: set TWELVE_DATA_KEY, TWELVE_DATA_EXTERNAL_DISPLAY_APPROVED           |
| Feature firms                  | warn   | disabled                                             | Optional: set FIRMS_MAP_KEY                                                    |
| Feature ais                    | warn   | disabled                                             | Optional: set AISSTREAM_KEY                                                    |
| Feature opensky                | warn   | disabled                                             | Optional: set OPENSKY_LICENSED                                                 |
| Feature entsoe                 | warn   | disabled                                             | Optional: set ENTSOE_TOKEN                                                     |
| Feature fingrid                | warn   | disabled                                             | Optional: set FINGRID_API_KEY                                                  |
| Feature email                  | warn   | disabled                                             | Optional: set SMTP_HOST, SMTP_FROM                                             |
| Feature web-push               | warn   | disabled                                             | Optional: set VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT               |
| Feature smart-home             | ok     | enabled                                              | —                                                                              |
| Feature google-calendar        | warn   | disabled                                             | Optional: set GOOGLE_CALENDAR_CLIENT_ID, GOOGLE_CALENDAR_CLIENT_SECRET         |
| Feature outlook-calendar       | warn   | disabled                                             | Optional: set OUTLOOK_CLIENT_ID, OUTLOOK_CLIENT_SECRET                         |
| Source RSS err-ru              | ok     | HTTP 206                                             | —                                                                              |
| Source RSS postimees-ru        | ok     | HTTP 206                                             | —                                                                              |
| Source RSS the-hindu           | ok     | HTTP 200                                             | —                                                                              |
| Source RSS cna                 | ok     | HTTP 200                                             | —                                                                              |
| Source RSS official-health     | ok     | HTTP 200                                             | —                                                                              |
| Source RSS official-government | ok     | HTTP 200                                             | —                                                                              |
| Source RSS abc-australia       | ok     | HTTP 200                                             | —                                                                              |
| Source RSS err-en              | ok     | HTTP 206                                             | —                                                                              |
| Source RSS err-et              | ok     | HTTP 200                                             | —                                                                              |
| Source RSS postimees           | ok     | HTTP 206                                             | —                                                                              |
| Source RSS delfi-ru            | ok     | HTTP 200                                             | —                                                                              |
| Source RSS guardian            | ok     | HTTP 206                                             | —                                                                              |
| Source RSS bbc                 | ok     | HTTP 200                                             | —                                                                              |
| Source RSS allafrica           | ok     | HTTP 206                                             | —                                                                              |
| Source RSS delfi               | ok     | HTTP 200                                             | —                                                                              |
| Source RSS buenosaires         | ok     | HTTP 206                                             | —                                                                              |
| Source RSS aljazeera           | ok     | HTTP 200                                             | —                                                                              |
| Source RSS france24            | ok     | HTTP 200                                             | —                                                                              |
| Source RSS ars                 | ok     | HTTP 200                                             | —                                                                              |
| Source RSS dw                  | ok     | HTTP 200                                             | —                                                                              |
| Source RSS verge               | ok     | HTTP 206                                             | —                                                                              |
| Source electricity             | ok     | HTTP 200                                             | —                                                                              |
| Source RSS npr                 | ok     | HTTP 200                                             | —                                                                              |
| Source RSS mercopress          | ok     | HTTP 200                                             | —                                                                              |
| Source USGS                    | ok     | HTTP 200                                             | —                                                                              |
| Source weather                 | ok     | HTTP 200                                             | —                                                                              |
| Source RSS bbc-business        | ok     | HTTP 200                                             | —                                                                              |
| Source GDACS                   | ok     | HTTP 200                                             | —                                                                              |
| Source Meteoalarm              | ok     | HTTP 200                                             | —                                                                              |
| Source Estonian warnings       | ok     | HTTP 200                                             | —                                                                              |
| Source OpenSky terms           | warn   | HTTP 403                                             | Inspect provider availability/terms; cached real data remains usable           |
| Source Baltic grid             | ok     | HTTP 200                                             | —                                                                              |
| Source GDELT                   | ok     | HTTP 206                                             | —                                                                              |
| Source Countries               | ok     | HTTP 206                                             | —                                                                              |
| Source AIS documentation       | ok     | HTTP 206                                             | —                                                                              |
| Source Travel advisory         | ok     | HTTP 200                                             | —                                                                              |
| Source World Bank              | ok     | HTTP 200                                             | —                                                                              |
| Source Statistics Estonia      | ok     | HTTP 200                                             | —                                                                              |
| Source FIRMS documentation     | ok     | HTTP 200                                             | —                                                                              |
| Source BoE                     | ok     | HTTP 200                                             | —                                                                              |
| Source Fed                     | ok     | HTTP 206                                             | —                                                                              |
| Source Eurostat                | ok     | HTTP 200                                             | —                                                                              |
| Source National GTFS (range)   | ok     | HTTP 206                                             | —                                                                              |
| Source Tallinn transit         | ok     | HTTP 200                                             | —                                                                              |
| Source ECB                     | ok     | HTTP 200                                             | —                                                                              |
| Source Roads                   | ok     | HTTP 206                                             | —                                                                              |
| Source EONET                   | ok     | HTTP 200                                             | —                                                                              |
| Source Radar                   | ok     | HTTP 200                                             | —                                                                              |
| Source Airport                 | ok     | HTTP 200                                             | —                                                                              |
| Source Forecast service        | ok     | HTTP 200                                             | —                                                                              |
| Source Aurora                  | ok     | HTTP 206                                             | —                                                                              |
| Source Air quality             | ok     | HTTP 200                                             | —                                                                              |
| Source Manifold                | ok     | HTTP 206                                             | —                                                                              |
| Source currency                | warn   | Unreachable within 8s                                | Check provider/network; API must remain available                              |
| Source Polymarket              | warn   | Unreachable within 8s                                | Check provider/network; API must remain available                              |
