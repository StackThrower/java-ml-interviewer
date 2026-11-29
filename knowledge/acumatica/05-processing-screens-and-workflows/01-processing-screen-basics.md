# Processing Screens and Workflows: Building a processing screen

## Purpose
Processing screens let users select many records and run an operation on them in the background: releasing documents, generating invoices, sending emails, syncing with external systems. They follow a standard pattern so users get consistent selection, progress and error reporting.

## Minimal example
```csharp
public class RouteRelease : PXGraph<RouteRelease>
{
    public PXCancel<DeliveryRoute> Cancel;
    public PXProcessing<DeliveryRoute,
        Where<DeliveryRoute.status, Equal<RouteStatus.planned>>> Routes;

    public RouteRelease()
    {
        Routes.SetProcessCaption("Release");
        Routes.SetProcessAllCaption("Release All");
        Routes.SetProcessDelegate(ReleaseRoutes);
    }

    public static void ReleaseRoutes(List<DeliveryRoute> routes)
    {
        var graph = PXGraph.CreateInstance<RouteMaint>();
        for (int i = 0; i < routes.Count; i++)
        {
            try
            {
                graph.Clear();
                graph.Release(routes[i]);
                PXProcessing<DeliveryRoute>.SetInfo(i, "Released");
            }
            catch (Exception ex)
            {
                PXProcessing<DeliveryRoute>.SetError(i, ex);
            }
        }
    }
}
```
The DAC needs an unbound `Selected` field (`[PXBool] [PXUIField(DisplayName = "Selected")]`) for the checkbox column. Process and Process All buttons are generated automatically.

## Static delegates
Make the processing method static (or ensure it doesn't capture the screen graph) because it runs in a separate long operation, outside the request that started it; capturing the UI graph leads to stale state and Acuminator warnings.

## Per-record results
`SetInfo`, `SetWarning`, `SetError` and `SetProcessed` mark rows; after processing, the screen shows results per record. Continue after one record fails; at the end, failures are summarized.

## Interview questions
- Why should the processing delegate be static?
- How do you report an error for one record without stopping the batch?
- What fields does a DAC need for a processing grid?
