# Acumatica Framework: DACs and Graphs — Keys, identity fields and numbering

## Natural keys and surrogate keys
Many Acumatica entities have a surrogate integer identity (`[PXDBIdentity]`, for example `InventoryID`, `BAccountID`) used in relations, plus a user-facing natural key (`InventoryCD`, `AcctCD`) that users type and that may be renamed. The CD field is shown in the UI, and selectors display it while storing the ID (`SubstituteKey`). Documents often use composite keys such as `OrderType` + `OrderNbr`.

## IsKey
Mark key fields with `IsKey = true` on the data type attribute. Keys are used by the cache to identify records (locate, merge, update). Getting keys wrong causes records to overwrite each other in the cache or "record already exists" errors.

## Identity before save
Inserted records get temporary negative identity values in the cache until persisted; the database then assigns real values. Child records referencing the parent's identity must use `[PXDBDefault(typeof(Parent.field))]`, so the framework replaces the temporary value with the real one during persist.

## Auto-numbering
Document numbers come from numbering sequences (configured on the Numbering Sequences form) via `AutoNumberAttribute` (for example, `[AutoNumber(typeof(SOOrderType.orderNumberingID), typeof(SOOrder.orderDate))]`). While unsaved, the number shows as `<NEW>`; the real number is assigned at persist. Manual numbering can be allowed per sequence.

## Multi-tenancy
Each tenant (company) has its data separated by a hidden `CompanyID` column handled automatically by the framework; developers don't filter on it. Branches and organizations add another layer via `BranchID` fields and restriction groups.

## Timestamps and concurrency
`[PXDBTimestamp]` on `tstamp` enables optimistic concurrency: if another user saved the record after you loaded it, saving raises an error ("Another process has updated the record").

## Interview questions
- Why do many entities have both an ID and a CD field?
- How does a child record get the parent's identity value before the parent is saved?
- What does `<NEW>` mean in a document number field?
