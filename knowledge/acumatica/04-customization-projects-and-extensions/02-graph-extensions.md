# Customization Projects and Extensions: Graph extensions in depth

## Declaring
```csharp
public class SOOrderEntry_Ext : PXGraphExtension<SOOrderEntry>
{
    public static bool IsActive() => PXAccess.FeatureInstalled<FeaturesSet.inventory>();

    public SelectFrom<DeliveryRoute>.View Routes;          // new view
    public PXAction<SOOrder> assignRoute;                  // new action
    [PXButton, PXUIField(DisplayName = "Assign Route")]
    protected virtual IEnumerable AssignRoute(PXAdapter adapter) { /* ... */ return adapter.Get(); }

    public override void Initialize() { /* runs when the graph is created */ }
}
```
Access the base graph via `Base` (`Base.Document.Current`), and other extensions via `Base.GetExtension<OtherExt>()`.

## IsActive
A static `IsActive()` method enables the extension conditionally (feature switches, licensing, configuration). Inactive extensions are skipped entirely, which avoids errors when related features are disabled. Acuminator recommends declaring it.

## Overriding methods
```csharp
public delegate void PersistDelegate();
[PXOverride]
public void Persist(PersistDelegate baseMethod)
{
    Validate();
    baseMethod();
}
```
Signature must match the base virtual method plus a final delegate parameter (often a generic `Func<...>`/`Action<...>` in modern code). Call the delegate to run the base logic (and other extensions' overrides in the chain).

## Overriding views and actions
Redeclaring a view with the same name replaces the base view; overriding an action's delegate replaces or wraps behavior (call `Base.action.Press(adapter)` carefully, or override the base virtual method behind it). Prefer extending over replacing.

## Multi-level extensions
`PXGraphExtension<SecondLevel, FirstLevel, SOOrderEntry>` can access the first-level extension's members (`Base1`) and runs after it.

## Generic and reusable extensions
The base product uses reusable extensions (taxes, discounts, addresses, sales price) attached to many graphs via mapped caches; custom code can follow the same pattern with abstract generic extensions.

## Interview questions
- How do you call base logic from an overridden method?
- What does `IsActive()` do and why is it recommended?
- How do you reference another extension from your extension?
