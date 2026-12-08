# Hommik testing

- During implementation, run only tests related to the changed files. Use
  `npm test -- path/to/file.test.ts` for explicit files or
  `npm test -- related src/path/to/file.ts` for Vitest's dependency selection.
- Run `npm test` at the end of each part. Run `npm run test:full` at the end
  of the whole task. Run `npm run test:slow` only when explicitly requested or
  in nightly CI.
- Use a quiet reporter with failures and a final summary. For timing and
  profiling, save machine-readable results separately.
- Keep regression coverage for final electricity prices, local clock and DST,
  auth and admin mode, account reset, calendar SSRF and privacy, migrations,
  device pairing and setup, remote permissions and token lifetimes, feed
  ordering, and news clustering, categories and geotags. Use one case per
  distinct rule and validate complete fixture tables without expanding them
  into independent tests for each combination.
