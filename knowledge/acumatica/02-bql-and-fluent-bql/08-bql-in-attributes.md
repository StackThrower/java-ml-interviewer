# BQL and Fluent BQL: BQL inside attributes

## Where BQL appears in attributes
- `PXSelector(typeof(Search<...>))` or F-BQL `typeof(SearchFor<Field>.Where<...>)`: lookup query and validation.
- `PXDefault(typeof(Search<...>))`: default from another record, such as a customer's default terms.
- `PXFormula(typeof(...))`: calculations with BQL functions (`Add`, `Sub`, `Mult`, `Div`, `Switch<Case<Where<...>, ...>, default>`, `IsNull<a, b>`, `Selector<field, otherField>` to read a field of the selected record).
- `PXParent(typeof(Select<...>))`: parent lookup.
- `PXRestrictor(typeof(Where<...>), message)`: adds extra filtering to an existing selector with a custom error message, often used in extensions to restrict base selectors without replacing them.
- `PXDBScalar` / `PXDBCalced`: SQL-evaluated expressions.
- `PXUIEnabled(typeof(Where<...>))`, `PXUIVisible(...)`, `PXUIRequired(...)`: declarative UI state based on conditions.

## Example
```csharp
[PXDBInt]
[PXUIField(DisplayName = "Vehicle")]
[PXSelector(typeof(SearchFor<Vehicle.vehicleID>
        .Where<Vehicle.active.IsEqual<True>
            .And<Vehicle.capacity.IsGreaterEqual<DeliveryRoute.totalWeight.FromCurrent>>>),
    SubstituteKey = typeof(Vehicle.vehicleCD), DescriptionField = typeof(Vehicle.descr))]
[PXUIEnabled(typeof(Where<DeliveryRoute.status.IsEqual<RouteStatus.planned>>))]
public virtual int? VehicleID { get; set; }
```

## Advantages of declarative logic
Attributes apply wherever the DAC is used: screens, imports, REST API and processing, so behavior is consistent. They reduce event-handler code and are visible in the DAC definition.

## Changing attributes in extensions
Use `CacheAttached` handlers with `[PXMergeAttributes]` to append or replace attributes for one graph, or DAC extensions with `[PXMergeAttributes]`, `[PXRemoveBaseAttribute]` and `[PXCustomizeBaseAttribute]` to change them everywhere. `PXRestrictor` is preferred for narrowing a base selector.

## Interview questions
- How would you restrict a base selector to active records only in a customization?
- What does `Selector<field, otherField>` do in a formula?
- Declarative attributes vs event handlers: when do you choose each?
