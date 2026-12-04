# Interrupted job journal recovery

Previously, a dev-process interruption could leave JobRun records marked running indefinitely. A recovered worker could also lose its lease and finish before the next heartbeat, incorrectly recording success.

Lease creation/takeover now reconciles earlier same-name running records in the same transaction. An unexpired lease and unrelated jobs are untouched. Completion checks and locks the still-owned lease in the transaction that records success. A former owner cannot release its successor's lease. A transient heartbeat error does not itself fail a job when transactional ownership is still valid. Newly skipped records have equal start/finish timestamps.

This changes no endpoint or response shape. The operational contract note and existing-DTO regression fixture preceded implementation. Journal recovery does not undo external effects, force-unlock leases or manually rerun work. Dormant interrupted jobs remain running until their next successful lease acquisition; there is no global rewriting of historical records.

SQLite and PostgreSQL each passed77 tests across8 files, including six recovery/race regressions. TypeScript, build and targeted formatting passed. The frozen compiled real API passed [354/354 audit rows across295 operations](verification/audit-job-recovery.md), without HTTP500/schema failures. Missing optional delivery/calendar configuration remains explicitly guarded. These targeted regressions do not replace the full phase gate after foundation item9.

Real-state evidence is [job-recovery-state.json](verification/job-recovery-state.json). Normal scheduler acquisition reconciled interrupted news/map/home/retention jobs, including the previously observed email-retention startup. Both API instances were200/real/ready; only the normal port3001 instance ran jobs. Latest actual cron runs for news, email retention, analytics retention and push delivery succeeded. The snapshot still contains two dormant forecast-refresh records and a running map refresh; it does not claim that every historical journal row was recovered.
