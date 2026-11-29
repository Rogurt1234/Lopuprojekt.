# Hommik v2 phase notes

## Phase 0

- Electricity remains EUR/MWh internally and now supplies explicit cents/kWh and configured VAT-inclusive cents/kWh. The VAT default is 0.24. Quarter-hour values and complete hourly averages are separate arrays. Tallinn day boundaries cover both DST transitions, and negative prices remain negative.
- Historical comparison: Elering dashboard CSV export for **27 November 2026**, local midnight `2026-11-26T22:00:00Z`, contains 96 quarter-hour rows. I inspected the first four CSV rows: 00:00 **208.22**, 00:15 **188.09**, 00:30 **176.93**, 00:45 **167.90 EUR/MWh**. Their first hourly mean is **185.285 EUR/MWh**, or **22.97534 cents/kWh including 24% VAT**. The complete-day mean is **208.725625 EUR/MWh**. All 96 JSON observations were compared to the dashboard's independently fetched CSV export. These checks use the dashboard export, rather than claiming a graphical chart was visually reviewed. `npm run test:live` re-fetches this historical day; deterministic tests use the committed checked observations.
- URL normalization covers protocol, mobile/AMP variants, tracking parameters, trailing slash and fragment variants. A unique normalized URL column enforces deduplication; source/title and near-title checks preserve distinct outlets for later clustering. Existing saved records survive URL merges during reference seeding.
- Pagination uses a strict descending `(publishedAt,id)` predicate; a regression pages through 200 timestamp-tied articles without repeated IDs.
- Verified additional feeds: Guardian World, Al Jazeera, DW, France 24 EN, NPR World, Ars Technica, The Verge, BBC Business. Regions and categories come from source metadata and classification. Original sources remain.
- Market catalog includes all verified Tallinn main-list names plus Riga/Vilnius, US/EU equities, ETFs/indexes, BTC/ETH/SOL, gold and Brent futures. The verified current symbols are **DGR1R**, **ROE1L**, and **EFT1T**; obsolete/example spellings are not supplied with fabricated prices. Search is database-backed. History stores real OHLC observations and returns stored data if a provider fails.
- Yahoo chart endpoints and CoinGecko were verified directly before use. Yahoo is the independent fallback when a keyed provider or Nasdaq table fails. Yahoo is an undocumented public endpoint and may require replacement later; cached history is retained.
- Prisma generation uses a schema/provider-specific output directory and a small client forwarding module. This avoids replacing a locked Windows engine DLL while the frontend's development backend is running. Application imports remain `@prisma/client`.

Verification reports: `verification/upstreams-v2.json`, `verification/baltic-symbols.json`, and `tests/fixtures/electricity-2026-11-27.json`.
