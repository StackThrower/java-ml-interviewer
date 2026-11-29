# Processing Screens and Workflows: Long-running operations

## Why long operations
Web requests must return quickly; heavy work (releasing hundreds of documents, generating files, calling external APIs) runs in a background thread while the UI shows a progress indicator and remains usable.

## Starting a long operation from an action
```csharp
[PXButton(CommitChanges = true)]
[PXUIField(DisplayName = "Recalculate Prices")]
protected virtual IEnumerable RecalculatePrices(PXAdapter adapter)
{
    Base.Save.Press();
    var orderType = Base.Document.Current.OrderType;
    var orderNbr = Base.Document.Current.OrderNbr;
    PXLongOperation.StartOperation(Base, () =>
    {
        var graph = PXGraph.CreateInstance<SOOrderEntry>();
        graph.Document.Current = graph.Document.Search<SOOrder.orderNbr>(orderNbr, orderType);
        PriceHelper.Recalculate(graph);
        graph.Save.Press();
    });
    return adapter.Get();
}
```
Save first, capture plain values (keys) rather than the UI graph, and create a fresh graph inside the delegate.

## Behavior
Only one long operation runs per graph instance key; the screen shows progress and the result (success, warning, error). Exceptions inside the delegate appear as the operation's error. `PXLongOperation.WaitCompletion` can block for completion in non-UI code; `PXLongOperation.GetStatus` checks status. Newer versions also provide an injectable long-operation manager API.

## Scheduling and API
Processing screens and actions can run on schedules (automation schedules) and from the REST API, which receives 202 Accepted and polls the operation status.

## Pitfalls
Capturing the UI graph or its caches in the lambda, relying on `Current` records inside the operation, performing very long single transactions (split into smaller units), and not handling partial failures.

## Interview questions
- Why create a new graph inside a long operation?
- What happens when a REST API call triggers a long operation?
- How do you report progress and errors from a long operation?
