# BQL and Fluent BQL: Common BQL mistakes and how to avoid them

## Mistakes
1. **Using `Current` outside the UI context.** In processing or API calls, the current record may be unrelated; pass explicit `@P` parameters.
2. **Parameter order mismatch** with several `Required`/`@P` parameters, silently returning wrong results.
3. **Comparing to null with `IsEqual`.** SQL `= NULL` matches nothing; use `IsNull` / `IsNotNull`.
4. **Left join null checks on the object.** The joined record is an empty instance, not null; check its key field.
5. **Forgetting composite keys** in joins (joining `SOLine` to `SOOrder` by `OrderNbr` only, ignoring `OrderType`), producing duplicates or wrong matches. Use `FK` declarations.
6. **Queries inside `RowSelected` or loops**, causing slow screens.
7. **Editable views where read-only would do**, adding cache overhead and unwanted modifications.
8. **Aggregating on editable views**, which isn't supported for updates.
9. **Mixing typed and untyped fields** (old-style `IBqlField` without `BqlType.Field`), which blocks F-BQL type checking.
10. **Stale query cache** after `PXDatabase` updates.
11. **Selecting large tables without filters** in delegates (full scans of `GLTran`).
12. **Assuming order** without `OrderBy`; SQL result order is undefined.

## Debugging queries
Use the Request Profiler to see the generated SQL and execution time; `PXTrace` to log parameter values; and unit tests with the Acumatica testing framework (`PX.Tests.Unit`) for business logic, where available. Acuminator highlights many errors at compile time.

## Interview questions
- Why might a BQL join between lines and orders return duplicate rows?
- How do you check for "no related record" with a left join?
- Why does `IsEqual<Null>` not work as expected?
