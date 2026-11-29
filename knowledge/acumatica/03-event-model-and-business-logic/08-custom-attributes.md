# Event Model and Business Logic: Writing custom attributes

## Why custom attributes
When the same logic applies to fields in many DACs or graphs (a validation, a formatting rule, a default), an attribute packages it once and applies everywhere the field is used, including APIs and imports.

## Event-subscriber attributes
Derive from `PXEventSubscriberAttribute` and implement subscriber interfaces for the events you need:
```csharp
public class PositiveValueAttribute : PXEventSubscriberAttribute, IPXFieldVerifyingSubscriber
{
    public void FieldVerifying(PXCache sender, PXFieldVerifyingEventArgs e)
    {
        if (e.NewValue is decimal d && d < 0)
            throw new PXSetPropertyException(Messages.ValueMustBePositive, _FieldName);
    }
}
```
Other interfaces include `IPXFieldDefaultingSubscriber`, `IPXFieldUpdatedSubscriber`, `IPXRowSelectedSubscriber`, `IPXRowPersistingSubscriber` and `IPXFieldSelectingSubscriber`. `CacheAttached(PXCache sender)` lets the attribute initialize per cache (subscribing to other fields' events, for example).

## Aggregate attributes
`PXAggregateAttribute` combines several attributes into one reusable unit, as domain attributes like `InventoryAttribute` do (data type, selector, UI field and restrictors together). Use it to standardize custom fields across DACs.

## Instance vs per-row state
Attribute instances are shared across rows in a cache; don't store row-specific state in attribute fields. Per-row behavior can be set with `PXUIFieldAttribute.SetEnabled(cache, row, ...)`-style methods that create row-level attribute copies.

## Testing and maintenance
Keep attributes focused, document their behavior, and prefer existing framework attributes (`PXRestrictor`, `PXFormula`, `PXUIEnabled`) before writing new ones.

## Interview questions
- When would you write a custom attribute instead of an event handler?
- What is `PXAggregateAttribute` used for?
- Why shouldn't attributes keep row-specific state?
