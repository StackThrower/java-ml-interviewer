# Event Model and Business Logic: How the Acumatica event model works

## Events instead of a monolithic save method
Business logic in Acumatica runs in event handlers raised by `PXCache` whenever records or fields change, whether the change comes from the UI, an import scenario, the REST API, or code calling `cache.Insert/Update/SetValueExt`. That's why the same rules apply consistently across all channels.

## Event families
- **Field events:** `FieldDefaulting`, `FieldUpdating`, `FieldVerifying`, `FieldUpdated`, `FieldSelecting`, plus `CommandPreparing` (SQL generation) and `ExceptionHandling`.
- **Row events:** `RowSelecting` (while reading from the database), `RowSelected` (before display), `RowInserting`/`RowInserted`, `RowUpdating`/`RowUpdated`, `RowDeleting`/`RowDeleted`, `RowPersisting`/`RowPersisted`.
- **CacheAttached:** a pseudo-event used to change field attributes for one graph.

## -ing vs -ed
"-ing" events run before the change is accepted and can modify or cancel it (`e.Cancel = true`, `e.NewValue`, throwing exceptions). "-ed" events run after the change and are where you react: update dependent fields, totals or related records.

## Typical order when a user changes a field
FieldUpdating (convert input) → FieldVerifying (validate) → value assigned → FieldUpdated (react) → the row-level update events for the modified record (RowUpdating/RowUpdated). When a record is inserted, each field is defaulted (FieldDefaulting → FieldUpdating → FieldVerifying) before the row insertion events. Don't rely on the order of handlers for different fields.

## Who handles events
Attributes on DAC fields subscribe to events (for example, `PXSelector` validates in FieldVerifying, `PXFormula` recalculates on updates). Graph handlers and graph extension handlers run in a defined sequence relative to attribute handlers, and extensions can wrap base handlers.

## Choosing the right event
Defaults in FieldDefaulting, validation in FieldVerifying or RowPersisting, dependent values in FieldUpdated, UI state in RowSelected, database-level checks before save in RowPersisting, and post-commit side effects in RowPersisted.

## Interview questions
- Why does business logic in events also apply to API imports?
- What's the difference between FieldVerifying and FieldUpdated?
- Where would you put a check that must run just before saving?
