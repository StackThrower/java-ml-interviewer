# Event Model and Business Logic: Common event-handling mistakes

## Mistakes and fixes
1. **Data changes in RowSelected.** Causes repeated updates, dirty caches and unexpected saves. Fix: move logic to FieldUpdated/RowUpdated.
2. **Queries in RowSelected or FieldSelecting.** Slow screens. Fix: computed fields in SQL, cached lookups, or calculate once.
3. **Missing null checks** for `e.Row`. Fix: `if (e.Row == null) return;`.
4. **Assigning properties instead of `SetValueExt`.** Dependent logic doesn't run. Fix: use the cache methods.
5. **Infinite recursion** between FieldUpdated handlers that update each other. Fix: compare values, use flags carefully, or restructure.
6. **Calling `Persist()` / `Save.Press()` in events.** Nested saves and inconsistent transactions. Fix: save from actions or Persist overrides.
7. **Throwing generic exceptions** (`Exception`) instead of `PXException` / `PXSetPropertyException` with localizable messages. Fix: use framework exceptions.
8. **Relying on handler order** between different fields or extensions without checking. Fix: put dependent logic in one place or use extension levels.
9. **Skipping base handlers** in overrides unnecessarily, breaking base functionality after upgrades.
10. **UI-only validation** (disabling fields) without server-side enforcement for API users.
11. **External calls inside RowPersisting/Open transaction**, holding locks and failing saves on network errors.
12. **Using `Current` from another view inside handlers** instead of `e.Row`, so logic acts on the wrong record when grids are involved.

## Tools
Acuminator detects many of these (for example, changes in RowSelected, queries in event handlers that shouldn't have them, saving in events, incorrect graph creation). Code reviews should include a checklist of these patterns.

## Interview questions
- Why is calling `Save.Press()` in FieldUpdated a problem?
- Which Acuminator diagnostics have you seen in practice?
- Why use `e.Row` instead of `View.Current` in an event handler?
