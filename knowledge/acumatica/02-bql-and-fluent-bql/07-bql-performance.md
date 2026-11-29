# BQL and Fluent BQL: Query performance best practices

## Avoid queries in hot paths
`RowSelected`, `FieldSelecting` and `RowSelecting` run many times per request (for every row displayed). Queries there multiply quickly; compute values in SQL with `PXDBScalar` / `PXDBCalced`, use joins, cache lookups, or use `PXSelectorAttribute.Select` and `PK.Find`, which are cached.

## Avoid N+1 loops
Instead of selecting each related record inside a `foreach`, fetch related data in one joined query, or load a dictionary keyed by ID before the loop.

## Select only what you need
Limit rows with selective `Where` conditions and `SelectWindowed` / `.SelectWindowed(graph, startRow, totalRows)` for top-N queries. Read-only views reduce overhead. Projections can expose a narrower set of fields.

## Indexes
Filters and joins on custom fields need database indexes, added through customization table scripts. Use the Request Profiler (and SQL Server execution plans) to find slow queries, and check index usage on large tables like `GLTran`, `INTran`, `SOLine` and `ARTran`.

## Large data processing
For imports or mass updates, process in batches, use separate graph instances (or `graph.Clear()` between documents) to keep caches small, and avoid holding huge result sets in memory.

## Bypassing the framework
`PXDatabase.Select`, `PXDatabase.SelectSingle` and `PXDatabase.Update` access tables directly without cache or events. They're fast for technical needs (counters, bulk flags on custom tables) but skip validations, audit fields, and related updates; avoid them for business documents.

## Acuminator
The Acuminator Roslyn analyzer flags BQL anti-patterns: queries in `RowSelected`, wrong parameter counts, mismatched field types, missing typed BQL fields, and more. Running it in CI keeps customizations healthy.

## Interview questions
- A grid with 200 rows takes 10 seconds to load. Where do you look?
- How do you show a related value per row without querying in `RowSelected`?
- When is `PXDatabase.Update` acceptable?
