# BQL and Fluent BQL: Read-only queries, query caching and the cache merge

## Cache merge
Standard (non-readonly) views merge database results with the cache: inserted records not yet saved appear, updated records show new values, deleted ones disappear. This keeps screens consistent while editing, but costs time and memory.

## Read-only views
`PXSelectReadonly<...>` and `SelectFrom<...>.View.ReadOnly` return database data without merging changes, and the records don't enter the cache as editable. Use them for lookups, reports, inquiries, validations that check committed data, and large result sets. Don't use them when you need to see the graph's own unsaved changes.

## Query result caching
The framework caches results of identical queries within a request in many cases, so repeating the same select is cheap; this can surprise you when data was changed with `PXDatabase` directly (the cache isn't aware). `graph.Caches[typeof(T)].ClearQueryCache()` (or `view.Cache.ClearQueryCache()`) clears it when necessary.

## Selector caching
`PXSelectorAttribute.Select<Field>(cache, row)` returns the record referenced by a selector field using the selector's caching, which is cheaper than issuing a new query, for example to get the `InventoryItem` behind `SOLine.InventoryID`.

## Primary-key lookups
With declared keys, `InventoryItem.PK.Find(graph, inventoryID)` reads one record by key and benefits from caching; `FK` classes help find parents (`SOLine.FK.Order.FindParent(graph, line)`).

## Slots for global caches
`PXDatabase.GetSlot<T>(key, typeof(Table1), ...)` keeps an application-level object (for example, a dictionary of settings) that's rebuilt automatically when any listed table changes, and is tenant-aware.

## Interview questions
- When should a view be read-only?
- How can a query return stale data after a direct database update?
- What's the cheapest way to get the inventory item referenced by a line?
