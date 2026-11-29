# Processing Screens and Workflows: Approval workflows

## Approval maps
Acumatica's approval engine routes documents to approvers based on approval maps: rules that evaluate document fields (amount, branch, vendor, project) and assign steps to users, workgroups or employees' managers. Documents with approvals enter a Pending Approval state and can be approved or rejected from the document or the Approvals screen, by email notifications, or in the mobile app.

## Implementing approvals in custom documents
The approval automation (`EPApprovalAutomation<TDocument, TApproved, TRejected, THold, TSetupApproval>` view in the graph) connects a document to the approval engine. The document DAC provides fields for approved, rejected and hold states and a `NoteID` used to link approval records. A setup table defines which approval map applies. Workflow states and transitions handle Pending Approval, Approved, and Rejected, with actions Approve and Reject.

## Adding approvals to an existing document type
For base documents that already support approvals, configure approval maps in preferences. For documents without built-in support, a customization adds the approval view, required DAC fields (via extensions), workflow states and transitions, and preferences to choose the map. It's a substantial customization; check whether the base product's newer versions already support it.

## Delegation and escalation
Approval rules can set due times, escalation to other approvers, and delegation when approvers are absent. Audit history records who approved and when.

## Typical interview scenario
"Purchase orders above $10,000 need CFO approval": configure an approval map with a condition on the order total and a step assigned to the CFO; ensure the PO workflow's approval states are enabled in preferences; test approval and rejection paths and notifications.

## Interview questions
- How are approvers determined for a document?
- What does a custom document need to support approvals?
- How would you require two levels of approval for large orders?
