# Acumatica Framework: DACs and Graphs — Messages, errors and localization

## Localizable messages
Define user-facing strings as constants in a class marked `[PXLocalizable]`:
```csharp
[PXLocalizable]
public static class Messages
{
    public const string RouteHasOpenStops = "The route {0} has open stops and cannot be closed.";
}
```
The framework collects them for translation. Throw with `throw new PXException(Messages.RouteHasOpenStops, route.RouteCD);` so the format arguments are applied after translation.

## Exception types
- `PXException`: a general business error shown to the user, rolling back the current operation.
- `PXSetPropertyException`: a field-level error or warning (with `PXErrorLevel.Error`, `Warning`, `RowError`, `RowWarning`), attached to a field via `cache.RaiseExceptionHandling<Field>(row, value, ex)` or thrown from `FieldVerifying`.
- `PXRowPersistingException`: validation failure during save for a specific field.
- `PXRedirectRequiredException`: navigates the user to another screen (for example, opening a created document); `PXReportRequiredException` opens a report. These are control-flow exceptions the UI handles.
- `PXOperationCompletedException` marks a long operation as completed with a message.

## Warnings vs errors
Warnings inform without blocking saving; errors block. Use `PXErrorLevel.Warning` for advisory checks (credit limit approaching) and errors for hard rules.

## Clearing errors
Errors set with `RaiseExceptionHandling` persist on the field until cleared (`RaiseExceptionHandling<Field>(row, value, null)`) or the value changes; forgetting to clear leaves stale messages.

## Tracing
`PXTrace.WriteInformation`, `WriteWarning` and `WriteError` write to the trace log viewable in the UI, which helps debug customizations in environments without a debugger.

## Interview questions
- How do you show a warning on a field without blocking the save?
- Why use `[PXLocalizable]` message classes?
- How do you redirect a user to a newly created document from an action?
