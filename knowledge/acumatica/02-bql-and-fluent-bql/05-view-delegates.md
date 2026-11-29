# BQL and Fluent BQL: View delegates and PXView

## View delegates
A method with the same name as the view (lowercase first letter) supplies the view's records instead of the default query:
```csharp
public SelectFrom<SOOrder>.View.ReadOnly Orders;
protected virtual IEnumerable orders()
{
    var filter = Filter.Current;
    var query = new SelectFrom<SOOrder>.Where<SOOrder.orderDate.IsGreaterEqual<@P.AsDateTime>>.View.ReadOnly(this);
    if (filter.CustomerID != null)
        query.WhereAnd<Where<SOOrder.customerID.IsEqual<SOFilter.customerID.FromCurrent>>>();
    foreach (SOOrder order in query.Select(filter.StartDate))
        yield return order;
}
```
Typical uses: dynamic filters based on a filter record, merging records from several sources, calculated rows, and inquiry screens.

## Performance
Delegates run whenever the view's data is requested (every refresh, sort, filter or page). Returning thousands of rows by iterating everything defeats paging. Use `PXView` with the incoming sort, filter and paging parameters so the database does the work:
```csharp
int startRow = PXView.StartRow; int totalRows = 0;
var rows = new PXView(this, true, query.View.BqlSelect)
    .Select(PXView.Currents, PXView.Parameters, PXView.Searches, PXView.SortColumns,
            PXView.Descendings, PXView.Filters, ref startRow, PXView.MaximumRows, ref totalRows);
PXView.StartRow = 0;
return rows;
```
This pattern passes the grid's sorting, filtering and paging to the SQL query.

## Delegates for editable views
If a delegate returns records for an editable view, return cached versions (`cache.Locate`) so in-memory changes are respected, and handle inserted records.

## Dynamic query modification
`view.WhereAnd<...>()`, `WhereOr`, `WhereNew` and `Join<...>` adjust a view instance's BQL at runtime without string building.

## Interview questions
- When would you write a view delegate?
- Why can a naive delegate make a grid slow?
- How do you build a query with optional filters?
