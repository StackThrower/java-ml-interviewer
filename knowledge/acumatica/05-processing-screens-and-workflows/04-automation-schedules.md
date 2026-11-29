# Processing Screens and Workflows: Automation schedules and background jobs

## Automation schedules
Processing screens (and some actions and import scenarios) can run on a schedule: daily, weekly, monthly or at intervals within time windows. A schedule stores the filter values and selection rules (for example, "process all records matching the filter") and runs under a specific user's permissions.

## Typical uses
Nightly invoice generation, scheduled data exports and imports, recurring email notifications, periodic synchronization with external systems, inventory replenishment calculations, and recalculations.

## Design considerations
- Make processing idempotent: a rerun shouldn't duplicate documents.
- Filter appropriately so each run picks up only pending records (status flags, last-processed timestamps).
- Handle partial failures and make them visible: processing results, email alerts, or custom logs.
- Respect licensing and API limits when integrating with external systems.
- Avoid overlapping runs for long jobs; check for running operations and size schedules to the expected workload.
- Run under a dedicated service user with only the needed access rights.

## Monitoring
Schedule execution history and the System Monitor show running and failed processes. For critical jobs, add notifications (business events or emails) on failure.

## Business events as triggers
For event-driven rather than time-driven automation, business events can trigger actions or notifications when data changes or on schedules based on generic inquiry results.

## Interview questions
- How would you implement a nightly sync with an external warehouse system?
- What makes a scheduled process safe to rerun?
- Under which user should automation schedules run?
