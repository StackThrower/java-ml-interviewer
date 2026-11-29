# Acumatica Framework: DACs and Graphs — Graph lifecycle and performance

## Request lifecycle
On each UI callback the framework creates the graph (constructor and extension `Initialize()`), restores cache state from the session, applies incoming field changes (raising field and row events), executes the requested action, selects data for visible views (raising `RowSelecting` and `RowSelected`), and returns changed data to the browser. Constructors and `Initialize` therefore run very often and must be lightweight; heavy setup queries belong in lazily evaluated views or cached slots.

## Caching reference data
Use `PXSetup<T>` views for preferences, `PXSelectorAttribute.Select` to reuse selector-cached records, and `PXDatabase.GetSlot<T>` with dependencies on tables for application-wide caches of rarely changing data (invalidated automatically when those tables change). Don't create static caches that ignore tenants.

## Avoiding N+1 queries
Don't call queries inside `RowSelected` or loops over grid rows. Use joins, `PXDBScalar` fields, projections, or pre-fetching into dictionaries. Acuminator flags many of these patterns.

## Read-only data
Use `SelectFrom<...>.View.ReadOnly` or `PXSelectReadonly` for lookups and reports to skip cache merging; use `SelectWindowed` / `.SelectWindowed(graph, start, count)` or `PXView` with paging for large data sets.

## Graph creation costs
Creating graphs is relatively expensive. In loops (imports, processing) reuse a graph and call `graph.Clear()` between records, or create one per record when isolation matters. Avoid creating graphs in `RowSelected`.

## Diagnostics
The Request Profiler shows SQL queries, durations and counts per request; trace logs and the System Monitor help find slow screens and long operations. Check indexes for custom tables used in filters.

## Interview questions
- Why must graph constructors be cheap?
- How would you cache a rarely changing configuration table across requests?
- What tools do you use to diagnose a slow Acumatica screen?
