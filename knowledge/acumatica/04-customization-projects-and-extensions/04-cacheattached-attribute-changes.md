# Customization Projects and Extensions: CacheAttached and attribute changes per graph

## Purpose
`CacheAttached` handlers replace or merge the attributes of a field for one graph only, for example, making a field required on one screen, changing a selector's restriction, or adding a default only in a specific context.

## Syntax
```csharp
public class SOOrderEntry_Ext : PXGraphExtension<SOOrderEntry>
{
    [PXMergeAttributes(Method = MergeMethod.Append)]
    [PXDefault(PersistingCheck = PXPersistingCheck.NullOrBlank)]
    protected virtual void _(Events.CacheAttached<SOOrder.customerRefNbr> e) { }
}
```
The method body is empty; the attributes on the method define the change. Classic naming: `SOOrder_CustomerRefNbr_CacheAttached(PXCache sender)`.

## Merge methods
- **Replace** (default without `PXMergeAttributes`): the attributes on the handler fully replace the field's attributes, so you must repeat everything you want to keep, which is fragile across upgrades.
- **Append:** add attributes to the existing set.
- **Merge:** add new attributes and override properties of attributes of the same type.
Combine with `PXRemoveBaseAttribute`, `PXCustomizeBaseAttribute` and `PXRestrictor` for precise changes.

## Choosing scope
- Change for every screen and API → DAC extension attribute changes.
- Change for one graph → CacheAttached in that graph's extension.
- Narrow a selector → `PXRestrictor` with a meaningful message.

## Pitfalls
Replace semantics silently dropping important attributes (like `PXSelector` or `PXDBDefault`), conflicting attribute changes from multiple customizations, and changes that make imports or API calls fail because a field became required.

## Interview questions
- How do you make a field required only on the Sales Orders screen?
- What happens if you omit `PXMergeAttributes` in CacheAttached?
- How do you restrict a selector without rewriting it?
