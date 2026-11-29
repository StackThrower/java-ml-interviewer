# BQL and Fluent BQL: Fluent BQL syntax

## Why F-BQL
Fluent BQL reads like SQL from left to right, avoids deeply nested `Where2` constructs, and is type-safe through typed fields (`BqlString.Field`, `BqlInt.Field`). It's the recommended style for new code; classic and fluent BQL can coexist.

## Shape
```csharp
public SelectFrom<SOOrder>
    .InnerJoin<Customer>.On<Customer.bAccountID.IsEqual<SOOrder.customerID>>
    .Where<SOOrder.orderType.IsEqual<SOOrderType.salesOrder>
        .And<SOOrder.status.IsIn<SOOrderStatus.open, SOOrderStatus.hold>>
        .And<SOOrder.orderDate.IsGreaterEqual<@P.AsDateTime>>>
    .OrderBy<SOOrder.orderDate.Desc, SOOrder.orderNbr.Asc>
    .View RecentOrders;
```
Clauses chain in SQL order: joins (`InnerJoin`, `LeftJoin`, `RightJoin`, `FullJoin`, `CrossJoin`), `Where`, `AggregateTo<GroupBy<...>, Sum<...>>`, `Having`, `OrderBy`, then `.View` (or `.View.ReadOnly`, or `.SearchFor<field>` inside attributes).

## Conditions
Field methods: `IsEqual`, `IsNotEqual`, `IsGreater`, `IsLess`, `IsGreaterEqual`, `IsLessEqual`, `IsNull`, `IsNotNull`, `IsIn`, `IsNotIn`, `IsLike`, `IsBetween`. Combine with `.And<...>` and `.Or<...>`; group with `Brackets<...>`:
```csharp
.Where<Brackets<SOOrder.hold.IsEqual<True>.Or<SOOrder.creditHold.IsEqual<True>>>
    .And<SOOrder.orderType.IsEqual<@P.AsString>>>
```

## Parameters
`@P.AsString`, `@P.AsInt`, `@P.AsDateTime`, `@P.AsDecimal`, `@P.AsBool`, `@P.AsGuid` for required arguments; `Field.FromCurrent` for values from the current record (equivalent to `Current<Field>`); `Field.AsOptional` for optional semantics.

## Foreign-key joins
With declared keys: `.InnerJoin<SOOrder>.On<SOLine.FK.Order>` replaces explicit key comparisons and avoids mistakes in composite keys.

## Executing ad hoc queries
```csharp
var order = SelectFrom<SOOrder>
    .Where<SOOrder.orderType.IsEqual<@P.AsString>.And<SOOrder.orderNbr.IsEqual<@P.AsString>>>
    .View.Select(graph, "SO", "SO000123").TopFirst;
```
`.TopFirst` returns the first record or null; `.SelectSingle` and `PXResultset.FirstTableItems` are other helpers.

## Interview questions
- Translate a classic BQL query with `Where2` into F-BQL.
- What do `FromCurrent` and `@P.AsString` mean?
- What does `.View.ReadOnly` change?
