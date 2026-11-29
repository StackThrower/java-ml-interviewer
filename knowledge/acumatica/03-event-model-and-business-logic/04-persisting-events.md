# Event Model and Business Logic: RowPersisting and RowPersisted

## RowPersisting
Raised for each modified record right before its SQL command is executed, inside the save transaction. `e.Operation` indicates insert, update or delete (compare with `PXDBOperation.Insert` etc., masking with `& PXDBOperation.Command`). Use it for final validation that depends on the complete record, or for setting values that must be calculated at save time:
```csharp
protected virtual void _(Events.RowPersisting<DeliveryRoute> e)
{
    if (e.Operation.Command() == PXDBOperation.Delete) return;
    if (e.Row.Status == RouteStatus.Released && e.Row.VehicleID == null)
        e.Cache.RaiseExceptionHandling<DeliveryRoute.vehicleID>(e.Row, null,
            new PXSetPropertyException(Messages.VehicleRequired, PXErrorLevel.Error));
}
```
Errors raised this way stop the save and highlight the field. Setting `e.Cancel = true` skips writing that record.

## RowPersisted
Raised after the command executes. `e.TranStatus` is `Open` (inside the transaction, so changes can still be rolled back, and you can perform related database work), then raised again with `Completed` after commit or `Aborted` after rollback. Post-commit side effects, like sending notifications or calling external systems, belong in the `Completed` phase, ideally queued asynchronously so failures don't affect the save.

## Overriding Persist instead
For logic that spans several caches (for example, creating a related document after saving), override `Persist` in a graph extension with `[PXOverride]` and wrap work in `PXTransactionScope` when it must be atomic.

## Pitfalls
- Querying or modifying other caches in RowPersisting can produce inconsistent saves; prefer earlier events or Persist overrides.
- Calling `Persist()` again from inside persisting events causes recursion.
- External HTTP calls inside the transaction hold locks and can fail the save; move them outside.

## Interview questions
- What's the difference between `TranStatus.Open` and `Completed`?
- Where would you call an external API after a document is saved?
- How do you validate a field only when the record is inserted?
