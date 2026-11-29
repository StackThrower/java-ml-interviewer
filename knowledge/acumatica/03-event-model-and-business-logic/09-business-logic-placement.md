# Event Model and Business Logic: Where to put business logic

## Guidelines
- **Defaults:** `PXDefault` / `PXFormula` attributes, or FieldDefaulting handlers for complex cases.
- **Field validation:** FieldVerifying (immediate feedback) and attributes.
- **Cross-field validation at save:** RowPersisting.
- **Dependent field updates:** FieldUpdated with `SetValueExt` / `SetDefaultExt`, or formulas.
- **Totals and aggregates:** `PXFormula` with `SumCalc`, or explicit recalculation in row events.
- **UI state:** RowSelected or declarative `PXUIEnabled`/`PXUIVisible`, or workflow field states.
- **Document lifecycle and status rules:** the workflow API (states, transitions, conditions).
- **Multi-step operations and side effects:** actions and `Persist` overrides, with long operations for heavy work.
- **Reusable domain logic:** helper classes or graph extensions shared by several graphs (reusable "generic" graph extensions on interfaces/mapped caches, as the base product does for taxes, discounts and addresses).

## Keep graphs thin, logic testable
Extract pure calculations into static helper classes or services that take inputs and return results; call them from events. This simplifies unit testing and reuse.

## Respect the framework flow
Make changes through caches and graphs so events and validations run. Avoid direct database writes for business data, avoid saving inside events, and avoid creating other graphs in RowSelected.

## Cross-document logic
When one document affects another (for example, a sales order creating a shipment), use the target document's graph (`PXGraph.CreateInstance<SOShipmentEntry>()`) so its rules apply, and handle errors per document.

## Upgrade safety
Logic in extensions and events survives upgrades better than copies of base code. Track base methods you override; review release notes for changes to them.

## Interview questions
- Where would you put the rule "orders over $10,000 require approval"?
- How would you make reusable logic for several document types?
- Why should you avoid saving inside an event handler?
