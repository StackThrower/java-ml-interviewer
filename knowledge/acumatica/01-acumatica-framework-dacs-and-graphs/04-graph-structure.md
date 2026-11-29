# Acumatica Framework: DACs and Graphs — Graph structure, views and actions

## The graph
A graph (`PXGraph<T>`) is the business logic controller behind a screen or service operation. `PXGraph<TGraph, TPrimary>` adds standard actions (Save, Cancel, Insert, Delete, Copy/Paste, First/Previous/Next/Last) for the primary DAC. Entry screens typically use `<Entity>Entry` or `<Entity>Maint` naming (`SOOrderEntry`, `CustomerMaint`), processing graphs use `<Entity>Process`, inquiries use `<Entity>Inq`.

## Data views
```csharp
public class RouteMaint : PXGraph<RouteMaint, DeliveryRoute>
{
    public SelectFrom<DeliveryRoute>.View Routes;
    public SelectFrom<RouteStop>
        .Where<RouteStop.routeID.IsEqual<DeliveryRoute.routeID.FromCurrent>>
        .OrderBy<RouteStop.sequence.Asc>.View Stops;
}
```
The first (primary) view drives the form header; detail views reference the current header record via `Current` / `.FromCurrent`. Views are bound to UI containers by name. `PXSetup<T>` views load single-record setup (preferences) tables and raise an error if setup isn't configured. `PXFilter<T>` holds an unbound filter record for inquiry and processing screens.

## Actions
```csharp
public PXAction<DeliveryRoute> optimize;
[PXButton(CommitChanges = true)]
[PXUIField(DisplayName = "Optimize Route")]
protected virtual IEnumerable Optimize(PXAdapter adapter)
{
    Save.Press();
    var route = Routes.Current;
    PXLongOperation.StartOperation(this, () => RouteOptimizer.Run(route.RouteID));
    return adapter.Get();
}
```
`CommitChanges = true` sends pending UI changes before the action runs. Actions return `adapter.Get()` (the current records) to keep the screen state. Actions can appear on the toolbar, in menus, and be exposed through the REST API and the workflow.

## Creating graphs in code
Use `PXGraph.CreateInstance<SOOrderEntry>()` so extensions are attached; set `graph.Document.Current = ...` to load a document, change data through the graph's views and caches, then call `graph.Actions.PressSave()` or `graph.Save.Press()`. This runs all business logic, unlike direct database writes.

## Interview questions
- What does `PXGraph<TGraph, TPrimary>` provide?
- Why create graphs with `CreateInstance` rather than `new`?
- What does `CommitChanges = true` do on a button?
