# Acumatica Framework: DACs and Graphs — PXCache and the record lifecycle

## One cache per DAC type
`graph.Caches[typeof(SOLine)]` (or `view.Cache`) holds the DAC records the graph has loaded or modified, keyed by the DAC's key fields. Each modified record has a status: `Inserted`, `Updated`, `Deleted`, `InsertedDeleted` (inserted then deleted, so nothing will be written), `Notchanged` or `Held`. `cache.IsDirty` tells whether there are unsaved changes.

## Modifying records
- `cache.Insert(row)`: raises defaulting and insertion events, returns the inserted copy (use the returned object).
- `cache.Update(row)`: raises update events. Pattern: copy the record, change fields, then update (`var copy = (SOLine)cache.CreateCopy(line); copy.OrderQty = 5; cache.Update(copy);`).
- `cache.Delete(row)`: marks for deletion (cascades through `PXParent`).
- `cache.SetValueExt<SOLine.orderQty>(row, 5m)`: sets one field through the full field event chain (updating, verifying, updated) as if a user typed it.
- `cache.SetValue<...>`: assigns silently, without events; use only when you deliberately skip logic.
- `cache.SetDefaultExt<...>(row)`: re-runs defaulting for a field.
- `cache.GetStatus(row)`, `cache.Locate(row)`, `cache.Current`, `cache.Cached` (all cached records).

## Merge with the database
Views read through the cache: query results are merged with inserted, updated and deleted records in memory, so the graph sees its own unsaved changes. Read-only views skip this merge for speed.

## Persist
`graph.Persist()` (Save) writes all dirty caches in one database transaction in a defined order, raising `RowPersisting` and `RowPersisted` events per record. After a successful save, caches are cleared of change statuses and identities are replaced with database values.

## Stateless requests
Graphs aren't kept in memory between requests; the framework serializes cache state (modified records, current records) into the session and rebuilds the graph on each callback. Graph instance fields don't survive between requests unless stored in views or session-backed structures, a common surprise for newcomers.

## Interview questions
- `SetValue` vs `SetValueExt`?
- Why use `CreateCopy` before `Update`?
- Why can't you keep state in a graph's private field across button clicks?
