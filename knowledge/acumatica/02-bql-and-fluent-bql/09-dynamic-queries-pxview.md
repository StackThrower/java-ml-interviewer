# BQL and Fluent BQL: Dynamic queries and runtime BQL construction

## Modifying a view instance
```csharp
var cmd = new SelectFrom<ARInvoice>.Where<ARInvoice.released.IsEqual<True>>.View.ReadOnly(this);
if (filter.CustomerID != null)
    cmd.WhereAnd<Where<ARInvoice.customerID.IsEqual<@P.AsInt>>>();
if (filter.OnlyOverdue == true)
    cmd.WhereAnd<Where<ARInvoice.dueDate.IsLess<AccessInfo.businessDate.FromCurrent>>>();
```
`WhereAnd`, `WhereOr`, `WhereNew` (replace the condition), `Join<>` and `OrderByNew` change a view's command at runtime. Track which parameters you added so arguments are passed in the correct order.

## Building BQL from types
`BqlCommand.CreateInstance(typeof(Select<>), dacType)` and `BqlCommand.Compose(...)` create commands from `Type` objects when the DAC or field is only known at runtime (generic utilities, configurable features). `PXView` executes them with the graph.

## Filters from the UI
Grid filters, searches and sorting arrive in `PXView.Filters`, `PXView.Searches` and `PXView.SortColumns`; pass them through in view delegates instead of filtering in memory.

## Generic inquiries as an alternative
For user-configurable queries, generic inquiries let administrators build queries without code; developers can expose GIs as data sources for dashboards, OData and side panels.

## Raw SQL
There's no general raw SQL API for business queries; `PXDatabase` methods and stored procedures (in customization scripts) exist for special technical cases. Prefer BQL for portability, tenant isolation and security (it can't be injected with user strings).

## BQL constants for runtime values
Use parameters (`@P.As...`) for values known at runtime rather than creating constants dynamically.

## Interview questions
- How would you add optional filters to a query based on a filter form?
- How do you construct a query for a DAC type known only at runtime?
- Why prefer BQL to raw SQL in customizations?
