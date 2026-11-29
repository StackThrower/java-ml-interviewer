# Event Model and Business Logic: Handler order and overriding base handlers

## Who runs first
For most events, handlers execute in a defined order across attributes, the base graph and graph extensions. Broadly: for "-ing" and FieldDefaulting/FieldVerifying events, graph-level handlers (with extensions' handlers first, most derived extension first) run before attribute handlers, so code can override attribute behavior; for "-ed" events such as FieldUpdated, RowUpdated and RowSelected, attribute handlers and base graph handlers run first, then extensions, so extensions react to the final state. Exact orders are documented per event; when the order matters, check it rather than assume.

## Adding a handler in an extension
Declaring a handler in a graph extension adds to the base logic; both run.
```csharp
public class SOOrderEntryExt : PXGraphExtension<SOOrderEntry>
{
    protected virtual void _(Events.RowSelected<SOOrder> e)
    {
        if (e.Row == null) return;
        PXUIFieldAttribute.SetVisible<SOOrderExt.usrDeliveryNote>(e.Cache, e.Row, e.Row.OrderType == "SO");
    }
}
```

## Wrapping a base handler
To control whether and when the base handler runs, add the base delegate parameter (classic signature):
```csharp
protected virtual void SOLine_OrderQty_FieldVerifying(PXCache sender, PXFieldVerifyingEventArgs e, PXFieldVerifying baseHandler)
{
    // logic before
    baseHandler?.Invoke(sender, e);   // or skip it deliberately
    // logic after
}
```
Skipping base handlers is risky: future versions may move important logic there.

## Overriding graph methods
Virtual graph methods are overridden with `[PXOverride]` and a delegate parameter matching the base signature (for example, `public virtual void Persist(Action del)`), calling `del()` to run the base implementation.

## Extension levels
Extensions of extensions (`PXGraphExtension<SecondExt, FirstExt, SOOrderEntry>`) run after the extensions they depend on, giving deterministic ordering when several customizations touch the same graph.

## Interview questions
- How do you run your logic before the base FieldVerifying handler?
- What are the risks of not calling the base handler?
- How does `[PXOverride]` work?
