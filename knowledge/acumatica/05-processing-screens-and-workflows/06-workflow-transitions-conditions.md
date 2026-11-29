# Processing Screens and Workflows: States, transitions, conditions and event handlers in workflows

## States and the status field
The state identifier is a DAC field (usually `Status`) with a fixed list of values. The workflow engine sets it during transitions; code shouldn't assign it directly in normal flows, otherwise the workflow state and UI configuration can get out of sync.

## Transitions
A transition moves a document from one state to another when triggered by:
- an action (the user clicks Release, Hold, Approve),
- a workflow event handler (a related document changed, such as a shipment confirming the order),
- conditions evaluated on save or on initialization (initial state chosen by data: on hold or open depending on preferences).
Transitions can run additional actions, set field values (`WithFieldAssignments`), and require conditions. Several transitions from one state with different conditions model branching.

## Conditions
Defined once and reused: `IsOnHold`, `IsCreditLimitExceeded`, `RequiresApproval`. They're BQL conditions on the document and can be combined. Use them for action visibility (`IsHiddenWhen`, `IsDisabledWhen`), transition guards, and field states.

## Workflow events
Events raised by code or other documents, allowing cross-document state changes without hard-coding transitions in business logic.

## Dialogs and forms
Workflow forms collect input during an action (a reason for rejection, a date), and field assignments write values as part of a transition.

## Composite workflows
Different flows can apply to the same screen depending on a type field (for example, order types with different behaviors), using workflow identifiers to pick the flow per record.

## Testing workflows
Test every state and transition: available actions, disabled fields, transitions triggered by related documents, and API behavior (actions exposed in endpoints obey the same workflow).

## Interview questions
- Why shouldn't code set the status field directly?
- How can another document's change move a document to a new state?
- How do you show an action only when a condition is met?
