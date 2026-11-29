# Processing Screens and Workflows: Filtered processing and processing parameters

## PXFilteredProcessing
Adds a filter form above the processing grid; the grid shows records matching the filter, and filter values can parameterize the operation:
```csharp
public PXFilter<InvoiceFilter> Filter;
public PXFilteredProcessingJoin<ARInvoice, InvoiceFilter,
    InnerJoin<Customer, On<Customer.bAccountID, Equal<ARInvoice.customerID>>>,
    Where<ARInvoice.docDate, LessEqual<Current<InvoiceFilter.endDate>>,
      And<ARInvoice.released, Equal<False>>>> Invoices;

public InvoiceRelease()
{
    Invoices.SetProcessDelegate(list => ReleaseInvoices(list, Filter.Current));
}
```
Copy filter values into the delegate explicitly (a copy of the filter record), not by reading `Filter.Current` inside the long operation.

## Delegates for complex lists
A view delegate can build the processing list dynamically (records from several sources, calculated eligibility), returning records with `Selected` state preserved from the cache.

## Processing with a dialog
For operations needing user input (for example, a date for all records), use filter fields or a smart panel before processing, since dialogs can't appear inside the background operation.

## Choosing actions dynamically
Some screens let users choose the operation in the filter (an action drop-down); `SetProcessDelegate` is called in RowSelected of the filter or in `FieldUpdated` of the action field to switch delegates, a pattern used in mass-processing screens.

## Parallel processing
Large batches can be configured to process in parallel batches (parallel processing options on the processing view), which speeds throughput but requires thread-safe, independent per-record work.

## Interview questions
- How do you pass filter values into a processing delegate safely?
- How would you let users choose which operation to run on selected records?
- What must be true to process records in parallel?
