# API36 final HTTP qualification

Real audit **406/406**; actual eleven-state matrix **9229/9229**. All 338 operations are exercised in each state. Complete database qualification is recorded in [the final readiness report](FRONTEND_READY.md).

| State                |  Checks | Selected operations | Full table                                                                       |
| -------------------- | ------: | ------------------: | -------------------------------------------------------------------------------- |
| empty                | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-empty.md)                |
| stale                | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-stale.md)                |
| error-upstream       | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-error-upstream.md)       |
| error-not-configured | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-error-not-configured.md) |
| slow                 | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-slow.md)                 |
| breaking-news        | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-breaking-news.md)        |
| negative-prices      | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-negative-prices.md)      |
| no-tomorrow-prices   | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-no-tomorrow-prices.md)   |
| offline-device       | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-offline-device.md)       |
| subscription-lapsed  | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-subscription-lapsed.md)  |
| night-mode           | 839/839 |                 338 | [table](verification/audit-mock-scenarios-1796440154561-night-mode.md)           |

The [real table](verification/audit-frontend-final-clean-real-accepted.md) and each linked scenario table include actual HTTP status, count, newest timestamp, stale flag, latency, Zod shape and result. Expected authentication/configuration/provider errors keep their real statuses; a passing row is not a claim that unavailable data exists. No500 or shape failure is accepted. Native/canonical JSON, mutations, binary/redirect responses and typed SSE are covered. Slow checks verify the required delay.

The source was frozen during the matrix. Later maintenance changes only tests and the catalogue example; non-example OpenAPI hashes match. [Machine evidence](verification/frontend-final-api-qualification.json) hashes every table/report/log. No frontend or handler code changed.
