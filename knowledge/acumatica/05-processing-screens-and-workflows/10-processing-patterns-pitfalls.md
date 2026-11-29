# Processing Screens and Workflows: Processing patterns and pitfalls

## Good patterns
- One graph instance reused with `graph.Clear()` between records, or a fresh graph per record when isolation matters; never one giant transaction for all records.
- Load each record fresh inside processing (the list items may be stale copies) and check that it's still eligible (status unchanged).
- Report per-record status with `SetInfo` / `SetError` and continue after failures.
- Keep processing idempotent so reruns don't duplicate effects.
- Capture all needed parameters (filter values, user choices) into the delegate as plain values.
- Use transactions per document (or `PXTransactionScope` per logical unit) to keep locks short.
- For external calls, handle timeouts and retries, and record external IDs to avoid duplicate creation.

## Pitfalls
- Using the screen graph or `Filter.Current` inside the background operation.
- Swallowing exceptions so failures look like successes.
- Processing thousands of records with queries inside loops (N+1).
- Ignoring concurrency: another user editing the same document causes "updated by another process" errors; retry or report.
- Not respecting access rights: processing runs under the user who started it (or the schedule user), so permission errors may appear only in schedules.
- Very long single operations that time out or block other processes; split into batches.

## Monitoring
Use the System Monitor to view active processes, and logs or custom history tables to audit what was processed, by whom and when.

## Interview questions
- Why re-read each record inside the processing delegate?
- How do you prevent duplicate documents when a process is rerun?
- What would you check if a process works when run manually but fails on a schedule?
