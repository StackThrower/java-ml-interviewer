# Event Model and Business Logic: Field events in practice

## FieldDefaulting
Provides the initial value when a record is inserted or `SetDefaultExt` is called:
```csharp
protected virtual void _(Events.FieldDefaulting<SOLine, SOLine.siteID> e)
{
    var item = InventoryItem.PK.Find(Base, e.Row?.InventoryID);
    if (item?.DfltSiteID != null) { e.NewValue = item.DfltSiteID; e.Cancel = true; }
}
```
Setting `e.Cancel = true` stops other defaulting (such as `PXDefault`) from overriding your value.

## FieldUpdating
Converts the external representation into the internal value (for example, parsing a string to a number, trimming or upper-casing codes). Rarely needed in application code.

## FieldVerifying
Validates a new value before it's accepted. Reject it with an exception:
```csharp
protected virtual void _(Events.FieldVerifying<SOLine, SOLine.orderQty> e)
{
    if ((decimal?)e.NewValue < 0)
        throw new PXSetPropertyException(Messages.QtyCannotBeNegative, PXErrorLevel.Error);
}
```
The error is shown on the field and the value isn't applied. Warnings (`PXErrorLevel.Warning`) can be raised via `RaiseExceptionHandling` without blocking.

## FieldUpdated
Reacts after a value changed: set dependent fields with `SetValueExt` (so their events run), re-default fields with `SetDefaultExt`, or recalculate. `e.OldValue` gives the previous value. Avoid infinite loops where two fields update each other.

## FieldSelecting
Adjusts the value or field state before it's returned to the UI (display-only transformations, dynamic lists, computed unbound values). It runs frequently, so avoid queries.

## Typed vs classic handler declarations
Generic typed handlers (`_(Events.FieldUpdated<DAC, DAC.field> e)`) give compile-time checks and typed `e.Row`. The classic naming convention `DAC_Field_FieldUpdated(PXCache sender, PXFieldUpdatedEventArgs e)` is still common in older code and base graphs.

## Interview questions
- How do you prevent `PXDefault` from overriding a value you set in FieldDefaulting?
- Why use `SetValueExt` in FieldUpdated instead of assigning the property?
- Where would you validate that a discount doesn't exceed 50%?
