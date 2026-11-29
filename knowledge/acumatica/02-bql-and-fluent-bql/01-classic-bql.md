# BQL and Fluent BQL: Classic BQL syntax

## Idea
BQL (Business Query Language) expresses SQL queries as nested C# generic types, so queries are checked by the compiler, refer to DAC fields instead of column strings, are translated to the right SQL dialect, respect tenant separation, and merge with the graph's cached changes.

## Basic forms
```csharp
PXSelect<SOOrder,
    Where<SOOrder.orderType, Equal<Required<SOOrder.orderType>>,
      And<SOOrder.status, Equal<SOOrderStatus.open>>>,
    OrderBy<Desc<SOOrder.orderDate>>> OpenOrders;

PXSelectJoin<SOLine,
    InnerJoin<InventoryItem, On<InventoryItem.inventoryID, Equal<SOLine.inventoryID>>>,
    Where<SOLine.orderType, Equal<Current<SOOrder.orderType>>,
      And<SOLine.orderNbr, Equal<Current<SOOrder.orderNbr>>>>> LinesWithItems;
```
Other classes: `PXSelectGroupBy` (with `Aggregate<GroupBy<...>, Sum<...>>`), `PXSelectJoinGroupBy`, `PXSelectOrderBy`, `PXSelectReadonly`, `PXSelectReadonly2` (with joins).

## Comparison operators
`Equal`, `NotEqual`, `Greater`, `GreaterEqual`, `Less`, `LessEqual`, `Like`, `IsNull`, `IsNotNull`, `Between`, `In<>` with arrays. Conditions combine with `And<>`, `Or<>`, and grouping with `Where2<,>` for nested expressions, which quickly becomes hard to read.

## Constants
Compare to fixed values with constant classes:
```csharp
public class salesOrder : PX.Data.BQL.BqlString.Constant<salesOrder> { public salesOrder() : base("SO") { } }
```
Framework constants exist for common values (`SOOrderStatus.open`, `True`, `Zero`), and status list classes often include nested constant types.

## Executing
`PXSelect<...>.Select(graph, args)` returns a `PXResultset<T>`; `.SelectSingle(graph, args)` returns the first record or null; views declared on the graph are queried with `view.Select(args)`. Each `Required<>` parameter is filled positionally by the arguments.

## Search
`Search<Field, Where<...>>` returns a single field's value set and is used inside attributes (`PXSelector`, `PXDefault`) rather than as views.

## Interview questions
- Why use BQL instead of raw SQL strings?
- How do you express (A or B) and C in classic BQL?
- How do you compare a field to a constant string?
