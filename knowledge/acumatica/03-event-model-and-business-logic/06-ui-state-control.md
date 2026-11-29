# Event Model and Business Logic: Controlling UI state

## Field state
- `PXUIFieldAttribute.SetEnabled<Field>(cache, row, bool)`, `SetVisible`, `SetRequired`, `SetDisplayName`, `SetReadOnly` for one field or for all fields (`SetEnabled(cache, row, false)` disables the whole row, then re-enable selected fields).
- Declarative alternatives: `[PXUIEnabled(typeof(Where<...>))]`, `[PXUIVisible(...)]`, `[PXUIRequired(...)]` on DAC fields or via CacheAttached, which apply automatically without RowSelected code.
- With the workflow API, field states per document status are configured in the workflow (`WithFieldStates`), which is the preferred way for status-dependent behavior in documents that use workflows.

## Cache-level permissions
`view.Cache.AllowInsert`, `AllowUpdate`, `AllowDelete` control whether users can add, edit or remove records in a grid or form, typically set in RowSelected of the header based on status.

## Actions
`action.SetEnabled(bool)`, `SetVisible(bool)`, `SetCaption`; or workflow-defined availability per state. Actions can also be hidden from the UI but available to the API.

## Messages
Show field warnings with `cache.RaiseExceptionHandling<Field>(row, value, new PXSetPropertyException(msg, PXErrorLevel.Warning))`, and row-level warnings with `PXErrorLevel.RowWarning`. Clear them when the condition no longer applies.

## Dialogs
`view.Ask(header, message, MessageButtons.YesNo)` returns the user's choice in actions; `AskExt()` shows smart panels bound to a view. These work only in UI contexts; API calls receive default answers or errors, so design actions to work without dialogs when called programmatically.

## Rules of thumb
RowSelected sets state but doesn't change data; disabling a field in the UI doesn't secure it against API updates, so enforce real rules in FieldVerifying or RowPersisting and with access rights.

## Interview questions
- How do you make all fields read-only when a document is released, except notes?
- Why isn't disabling a field enough to protect its value?
- How do status-dependent field states work with the workflow API?
