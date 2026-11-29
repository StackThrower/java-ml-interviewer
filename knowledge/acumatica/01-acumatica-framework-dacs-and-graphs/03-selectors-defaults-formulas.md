# Acumatica Framework: DACs and Graphs — Selectors, defaults, formulas and parent-child links

## PXSelector
Defines a lookup (the magnifier control) and validates that entered values exist:
```csharp
[PXSelector(typeof(Search<InventoryItem.inventoryID,
        Where<InventoryItem.itemStatus, Equal<InventoryItemStatus.active>>>),
    typeof(InventoryItem.inventoryCD), typeof(InventoryItem.descr),
    SubstituteKey = typeof(InventoryItem.inventoryCD),
    DescriptionField = typeof(InventoryItem.descr))]
```
The listed fields are the lookup grid columns; `SubstituteKey` shows the CD while storing the ID; `DescriptionField` shows a description next to the value. Selector queries can reference `Current<>` values to depend on other fields (for example, only locations of the selected customer). Many domain-specific selector attributes exist (`InventoryAttribute`, `CustomerActive`, `Site`), so reuse them for consistent behavior.

## PXDefault
Provides a constant default, a default from another record (`typeof(Search<...>)` or `typeof(Current<...>)`), and makes the field required at save unless `PersistingCheck = PXPersistingCheck.Nothing`. For complex defaults, use a `FieldDefaulting` handler.

## PXFormula
Declarative calculations and aggregation:
```csharp
[PXFormula(typeof(Mult<SOLine.orderQty, SOLine.curyUnitPrice>))]
[PXFormula(null, typeof(SumCalc<SOOrder.curyLineTotal>))]
```
The first computes a field from others in the same row; the second maintains a parent total from children (`SumCalc`, `CountCalc`), updating automatically on insert, update and delete. `Default<field>` in a formula re-defaults the field when another changes.

## PXParent
`[PXParent(typeof(Select<SOOrder, Where<SOOrder.orderType, Equal<Current<SOLine.orderType>>, And<SOOrder.orderNbr, Equal<Current<SOLine.orderNbr>>>>>))]` links children to their parent: deleting the parent deletes children, and `SumCalc` formulas know where to aggregate. Combine with `PXDBDefault` on the child's key fields.

## Line numbers
`[PXLineNbr(typeof(SOOrder.lineCntr))]` assigns sequential line numbers using a counter field on the parent.

## Interview questions
- How do you make a selector show only active items?
- How would you keep a document total equal to the sum of its lines?
- What does `PXParent` do besides defining a relationship?
