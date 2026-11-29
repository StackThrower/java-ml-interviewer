# Acumatica Framework: DACs and Graphs — Persisting data and transactions

## Save pipeline
`Persist()` opens a transaction and saves dirty caches. For each record it raises `RowPersisting` (validation; can cancel the write), builds the SQL command (`CommandPreparing`), executes it, then raises `RowPersisted` with `TranStatus.Open`. After commit, `RowPersisted` fires again with `TranStatus.Completed` (or `Aborted` on rollback). Fields with `PXDefault` and required checks are validated at this point.

## Overriding Persist in an extension
```csharp
public class SOOrderEntryExt : PXGraphExtension<SOOrderEntry>
{
    [PXOverride]
    public virtual void Persist(Action basePersist)
    {
        // validation or preparation before the base save
        basePersist();
        // logic after the save (the transaction is committed here)
    }
}
```
Wrap extra writes together with the base save in a `PXTransactionScope` when they must be atomic.

## PXTransactionScope
```csharp
using (var ts = new PXTransactionScope())
{
    orderGraph.Save.Press();
    shipmentGraph.Save.Press();
    ts.Complete();
}
```
Nested scopes join the outer transaction; nothing commits until the outermost scope completes. If `Complete()` isn't called (for example, an exception), everything rolls back. Keep transactions short and avoid external calls (HTTP) inside them.

## Saving from code
Prefer saving through graphs so validations, defaults, numbering, totals and audit fields work. `PXDatabase.Insert`, `PXDatabase.Update` and `PXDatabase.Delete` bypass caches and business logic; use them only for technical tables or carefully considered bulk operations, never for business documents.

## Concurrency
Optimistic concurrency through `tstamp` fields; handle "another process has updated" errors by reloading. Long-running processes should process records in separate graph instances to keep transactions small and avoid lock contention.

## Interview questions
- When does `RowPersisted` fire and why twice?
- How do you save two documents atomically?
- Why avoid `PXDatabase.Update` for business documents?
