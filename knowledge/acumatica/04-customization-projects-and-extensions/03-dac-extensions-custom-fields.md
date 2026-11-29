# Customization Projects and Extensions: DAC extensions and custom fields

## Declaring custom fields
```csharp
public sealed class SOOrderExt : PXCacheExtension<SOOrder>
{
    public static bool IsActive() => true;

    #region UsrDeliveryNote
    [PXDBString(255, IsUnicode = true)]
    [PXUIField(DisplayName = "Delivery Note")]
    public string UsrDeliveryNote { get; set; }
    public abstract class usrDeliveryNote : PX.Data.BQL.BqlString.Field<usrDeliveryNote> { }
    #endregion
}
```
DAC extensions are `sealed` and add fields to the base DAC everywhere it's used. The `Usr` prefix is a convention (required by the Customization Project Editor for fields it generates) that prevents collisions with future base fields.

## Storage
Bound fields need columns in the base table; add them through the project's table items (the editor generates them when you create fields). Alternatively, extension tables (a separate table joined one-to-one via `PXTable` on the extension) keep custom columns out of base tables. Unbound fields (`PXString`, etc.) need no storage.

## Accessing values
`order.GetExtension<SOOrderExt>()`, `cache.GetExtension<SOOrderExt>(order)`, or `PXCache<SOOrder>.GetExtension<SOOrderExt>(order)`. In BQL, reference `SOOrderExt.usrDeliveryNote` like any field.

## Modifying base field attributes
In a DAC extension, redeclare the base property with `[PXMergeAttributes(Method = MergeMethod.Merge)]` plus new attributes, `[PXRemoveBaseAttribute(typeof(PXDefaultAttribute))]`, or `[PXCustomizeBaseAttribute(typeof(PXUIFieldAttribute), nameof(PXUIFieldAttribute.DisplayName), "Ship Via")]`. This applies in every graph. For a single graph, use a `CacheAttached` handler in the graph extension instead.

## Extensions on extensions
Second-level DAC extensions (`PXCacheExtension<SecondExt, FirstExt, SOOrder>`) can modify fields added by other extensions.

## Exposing custom fields
Add them to screens through the screen editor, to REST endpoints by extending the endpoint (or the generic custom fields mechanism), and to generic inquiries and reports.

## Interview questions
- Why prefix custom fields with `Usr`?
- How do you change the display name of a base field everywhere?
- What's the difference between modifying attributes in a DAC extension and in CacheAttached?
