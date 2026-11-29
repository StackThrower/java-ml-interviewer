# Acumatica Framework: DACs and Graphs — Unbound fields, virtual DACs and projections

## Unbound fields
Declared with non-DB attributes (`[PXString]`, `[PXDecimal]`, `[PXBool]`), they exist only in memory: calculated totals, UI helpers, selection checkboxes (`Selected` on processing screens), or values computed from other tables. Populate them with `PXFormula`, `PXDBScalar` (a subquery evaluated in SQL when the record is read), `PXDBCalced` (a SQL expression over the row's columns), `FieldSelecting` handlers, or `RowSelecting` logic.

## PXDBScalar and PXDBCalced
`[PXDBScalar(typeof(Search<Customer.acctName, Where<Customer.bAccountID, Equal<SOOrder.customerID>>>))]` fetches a value from another table inside the same SQL query, which avoids per-row queries (N+1). `[PXDBCalced(typeof(Sub<SOLine.orderQty, SOLine.shippedQty>), typeof(decimal))]` computes from columns in SQL, so the field can be filtered and sorted in grids.

## Virtual (filter) DACs
DACs without a table hold filter parameters for inquiry and processing screens, used with `PXFilter<TFilter>` views. All fields are unbound, and the record lives in the session.

## PXProjection
A projection DAC is a read-only (optionally updatable) view defined by a BQL query, similar to a SQL view:
```csharp
[PXProjection(typeof(SelectFrom<SOLine>
    .InnerJoin<SOOrder>.On<SOLine.FK.Order>
    .Where<SOOrder.status.IsEqual<SOOrderStatus.open>>))]
public class OpenSOLine : PXBqlTable, IBqlTable { /* fields with BqlField = typeof(SOLine.orderNbr) */ }
```
Fields map to source columns with `BqlField`. Projections allow joins and aggregates to be used like a single table in views, selectors and generic inquiries. With `Persistent = true`, updates are written back to the base tables.

## Foreign keys declarations
Modern DACs declare keys (`PK`, `FK` nested classes) such as `SOLine.FK.Order`, which make joins and lookups shorter and more consistent (`PK.Find(graph, keys)` retrieves a record by primary key).

## Interview questions
- How would you show the customer name on an order grid without N+1 queries?
- When would you use a projection DAC?
- What's the difference between `PXDBScalar` and `PXDBCalced`?
