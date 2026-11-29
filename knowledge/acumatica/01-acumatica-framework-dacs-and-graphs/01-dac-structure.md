# Acumatica Framework: DACs and Graphs — Anatomy of a DAC

## What a DAC is
A data access class describes a data entity: usually a database table, sometimes an unbound or virtual entity used only in the UI (for example, a filter). It implements `IBqlTable`, normally by deriving from `PXBqlTable` in current versions, and is marked `[Serializable]` with `[PXCacheName("...")]` for a readable name in the UI and error messages.

## Two parts per field
```csharp
[PXCacheName("Delivery Route")]
public class DeliveryRoute : PXBqlTable, IBqlTable
{
    #region RouteCD
    [PXDBString(15, IsKey = true, IsUnicode = true, InputMask = ">CCCCCCCCCCCCCCC")]
    [PXDefault]
    [PXUIField(DisplayName = "Route ID")]
    public virtual string RouteCD { get; set; }
    public abstract class routeCD : PX.Data.BQL.BqlString.Field<routeCD> { }
    #endregion
}
```
The abstract class (lowercase name) is the BQL field used in queries and attributes; the property holds the value. Typed field bases (`BqlString.Field`, `BqlInt.Field`, `BqlDecimal.Field`, `BqlDateTime.Field`, `BqlBool.Field`, `BqlGuid.Field`) enable type-checked Fluent BQL comparisons.

## Data type attributes
Bound (stored): `PXDBString`, `PXDBInt`, `PXDBDecimal` (with precision), `PXDBDate`/`PXDBDateAndTime`, `PXDBBool`, `PXDBGuid`, `PXDBIdentity`, `PXDBTimestamp`. Unbound (calculated, not stored): `PXString`, `PXInt`, `PXDecimal`, `PXBool`, etc. Unbound values are recomputed through formulas, `FieldSelecting` handlers or explicit code and are lost after the request unless recalculated.

## Common behavior attributes
`PXUIField` (label, visibility, enabled state), `PXDefault` (default value or required field; `PersistingCheck = PXPersistingCheck.Nothing` to allow nulls), `PXSelector` (lookup), `PXFormula` (calculation), `PXParent` (parent-child link for cascading deletes), `PXDBDefault` (copy a parent key on save), `PXStringList`/`PXIntList` (drop-down values), `PXNote` (attachments, notes and activities), and audit fields (`PXDBCreatedByID`, `PXDBCreatedDateTime`, `PXDBLastModifiedByID`, `PXDBLastModifiedDateTime`).

## Interview questions
- Why does each DAC field have both a class and a property?
- Bound vs unbound fields: when would you use an unbound field?
- What does `PXDefault` do on a key field without a default value?
