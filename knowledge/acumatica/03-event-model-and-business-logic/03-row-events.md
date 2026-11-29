# Event Model and Business Logic: Row events in practice

## RowSelected
Runs before a record is displayed and after many operations. Use it only for UI state: enabling or disabling fields and actions, visibility, warnings. Keep it fast and side-effect free (no data changes, no database writes, no heavy queries), because it runs repeatedly per request and for every visible row in grids.
```csharp
protected virtual void _(Events.RowSelected<DeliveryRoute> e)
{
    if (e.Row == null) return;
    bool editable = e.Row.Status == RouteStatus.Planned;
    PXUIFieldAttribute.SetEnabled<DeliveryRoute.vehicleID>(e.Cache, e.Row, editable);
    Stops.Cache.AllowInsert = editable;
    optimize.SetEnabled(editable);
}
```
Always check `e.Row == null`; RowSelected is raised with null to configure the empty form.

## RowInserting / RowInserted
RowInserting can cancel insertion or adjust the new record; RowInserted is good for creating related default child records or initializing values that depend on the full row.

## RowUpdating / RowUpdated
RowUpdating gives `e.Row` (old) and `e.NewRow` (new) and can cancel. RowUpdated gives `e.Row` (new) and `e.OldRow`, useful for comparing changes (`!e.Cache.ObjectsEqual<Field1, Field2>(e.Row, e.OldRow)`) and propagating changes to related records.

## RowDeleting / RowDeleted
RowDeleting can block deletion with an exception (for example, a record referenced elsewhere) or ask for confirmation in the UI. RowDeleted cleans up related data not covered by `PXParent` cascades.

## RowSelecting
Raised while a record is read from the database, before it enters the cache. Can compute unbound fields, but it runs within the data reader; avoid nested queries or wrap them in `new PXConnectionScope()`.

## RowPersisting / RowPersisted
Covered by the persisting pipeline: final validation (`e.Operation` tells insert, update or delete) and post-save actions.

## Interview questions
- Why must RowSelected never modify data?
- How do you detect which fields changed in RowUpdated?
- Why check for `e.Row == null`?
