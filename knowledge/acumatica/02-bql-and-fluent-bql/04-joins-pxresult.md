# BQL and Fluent BQL: Joins and PXResult

## Join results
Queries with joins return `PXResult<T1, T2, ...>` objects that hold one record per joined DAC. Cast to get each one:
```csharp
foreach (PXResult<SOLine, InventoryItem> res in LinesWithItems.Select())
{
    SOLine line = res;          // implicit conversion
    InventoryItem item = res;
    // or res.GetItem<InventoryItem>()
}
```
For left joins, the joined record isn't null when there's no match; its key fields are null, so check a key field (`item.InventoryID == null`).

## Join types
`InnerJoin`, `LeftJoin`, `RightJoin`, `FullJoin`, `CrossJoin`, and in classic BQL `LeftJoinSingleTable` (which keeps the join from multiplying rows in some cases). Join conditions go in `On<>` with the same operators as `Where`.

## Views with joins and the cache
Only the main (first) DAC of a view is updated through the view's cache; joined DACs are read-only context in that view. To modify joined records, use their own caches or views. Merging cached changes into joined results is approximate, so for screens that edit joined data, use separate views.

## Aggregates
```csharp
SelectFrom<SOLine>
    .Where<SOLine.inventoryID.IsEqual<@P.AsInt>>
    .AggregateTo<GroupBy<SOLine.orderType>, Sum<SOLine.orderQty>, Count>
    .View
```
Aggregate functions: `Sum`, `Min`, `Max`, `Avg`, `Count`, `GroupBy`. Results come back as DAC records where non-grouped fields hold aggregated values; aggregate views are read-only.

## Unions and subqueries
`Exists<>` and `NotExists<>` subqueries filter by related records without joining (avoiding duplicates). For more complex shapes, projections (`PXProjection`) or generic inquiries are often clearer.

## Avoid duplicates
Joining one-to-many relationships multiplies header rows; use `Exists`, aggregates, or separate queries when you need distinct headers.

## Interview questions
- How do you read both DACs from a joined query result?
- How do you detect "no match" in a left join?
- Why can't you update a joined DAC through the view?
