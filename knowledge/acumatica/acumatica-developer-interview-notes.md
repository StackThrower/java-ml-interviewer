# Acumatica Developer interview notes

Acumatica is a cloud ERP built on the Acumatica Framework (C#, .NET, ASP.NET). Developers customize it with DACs, graphs, BQL queries, event handlers and extensions, packaged as customization projects.

## Acumatica Framework: DACs and Graphs

### Data Access Class (DAC)
A DAC is a C# class that implements `IBqlTable` (usually by deriving from `PXBqlTable` in recent versions) and maps to a database table or a virtual entity. Every field has two parts: an abstract BQL field class (`public abstract class orderNbr : PX.Data.BQL.BqlString.Field<orderNbr> { }`) used in queries, and a property with attributes that holds the value. Field attributes define storage and behavior: `[PXDBString(15, IsKey = true, IsUnicode = true)]`, `[PXDBInt]`, `[PXDBDecimal]`, `[PXUIField(DisplayName = "Order Nbr.")]`, `[PXDefault]`, `[PXSelector]`, `[PXFormula]`, `[PXParent]`, `[PXDBIdentity]`. Unbound fields (`[PXString]`, `[PXInt]`) are calculated and not stored. Standard audit fields are `CreatedDateTime`, `LastModifiedByID`, and `tstamp` (`[PXDBTimestamp]`) for optimistic concurrency. `NoteID` with `[PXNote]` enables attachments, notes, and activities.

### Graph (business logic controller)
A graph is a class derived from `PXGraph<TGraph>` (or `PXGraph<TGraph, TPrimaryDAC>`, which adds standard Save, Cancel, Insert, Delete and navigation actions). It holds data views (`PXSelect<...>` or `SelectFrom<...>.View`), actions (`PXAction` with `[PXButton]` and `[PXUIField]`), and event handlers. One graph usually backs one screen. Create graphs with `PXGraph.CreateInstance<T>()`, never with `new`, so that extensions are applied.

### Caches and the data lifecycle
Each DAC type in a graph has a `PXCache` that holds modified records with their status (Inserted, Updated, Deleted, Notchanged). Changes stay in memory until `Persist()` (Save) writes them to the database in a transaction. Important methods: `cache.Insert`, `Update`, `Delete`, `SetValueExt` (raises field events), `SetValue` (doesn't), `RaiseExceptionHandling`, and `GetStatus`. Views read through the cache, so unsaved changes are visible to the graph's queries.

### Primary view and screen binding
The first data view (or the primary DAC) drives the form and the standard actions. ASPX or modern UI pages bind containers to views (`DataMember`) and controls to fields. The screen ID (for example `SO301000`) maps to the graph through the site map.

## BQL and Fluent BQL

### What BQL is
Business Query Language is a strongly typed query language expressed as C# generic types. It is translated to SQL and goes through the graph caches, merging results with unsaved changes. Classic BQL: `PXSelect<SOOrder, Where<SOOrder.orderType, Equal<Required<SOOrder.orderType>>>>`. Fluent BQL (F-BQL) is the recommended, more readable form: `SelectFrom<SOOrder>.Where<SOOrder.orderType.IsEqual<@P.AsString>>.View`.

### Parameters
`Current<Field>` takes the value from the cache's current record (or the default). `Optional<Field>` uses an explicit argument or falls back to `Current`. `Required<Field>` (F-BQL: `@P.AsString`, `@P.AsInt`) must be passed explicitly. A common bug is using `Current` where the current record is not the one you expect.

### Joins, aggregates and ordering
F-BQL: `.InnerJoin<SOLine>.On<SOLine.orderType.IsEqual<SOOrder.orderType>.And<SOLine.orderNbr.IsEqual<SOOrder.orderNbr>>>`, `.LeftJoin<...>`, `.AggregateTo<GroupBy<...>, Sum<...>>`, `.OrderBy<SOOrder.orderDate.Desc>`. Results of joins come back as `PXResult<SOOrder, SOLine>`, which you cast to each DAC.

### Read-only and performance concerns
`PXSelectReadonly` and `SelectFrom<...>.View.ReadOnly` bypass the cache merge, which is better for reports and lookups. Avoid queries inside loops (an N+1 pattern); fetch with joins or use `PXSelectorAttribute.Select` for selector rows. Use `PXView` or delegates for custom data sources. Use `PXDatabase.Select` or `PXDatabase.Update` only for rare low-level operations, because they bypass business logic and caches.

### View delegates
A method named after the view (`protected virtual IEnumerable documents()`) supplies its data, for example to merge calculated or filtered records. Delegates run on every request for that view, so they must be efficient.

## Event Model and Business Logic

### Row events
- `RowSelected`: UI state (enable or disable fields, visibility, warnings). It runs often, so never query heavily or change data here.
- `RowInserting` and `RowInserted`, `RowUpdating` and `RowUpdated`, `RowDeleting` and `RowDeleted`: react to cache changes. "-ing" events can cancel the operation (`e.Cancel = true`); "-ed" events run after the change.
- `RowPersisting` and `RowPersisted`: validation right before writing to the database, and post-save logic (`e.TranStatus`).

### Field events
- `FieldDefaulting`: provide the default value (`e.NewValue`).
- `FieldVerifying`: validate the new value; throw `PXSetPropertyException` to reject it.
- `FieldUpdating`: convert the external value to its internal representation.
- `FieldUpdated`: react to a changed value, for example by setting dependent fields with `SetValueExt` or `SetDefaultExt`.
- `FieldSelecting`: change the value or state shown in the UI.
- `ExceptionHandling` and `CommandPreparing` are lower-level.

### Event handler syntax and order
Generic typed handlers are the modern form: `protected virtual void _(Events.FieldUpdated<SOLine, SOLine.inventoryID> e)`. Attribute-level handlers run together with graph-level handlers in a defined order. In graph extensions you can override base handlers by adding a delegate parameter (`PXRowSelected baseHandler`) to control whether the base logic runs first.

### Typical good practices
Put defaulting in `FieldDefaulting` rather than in `RowInserted`, keep validation in `FieldVerifying` or `RowPersisting`, and keep `RowSelected` side-effect free. Use `PXUIFieldAttribute.SetEnabled` and `SetVisible` for UI state, `PXSetPropertyException` with `PXErrorLevel` for warnings and errors on fields, and localizable messages through a `[PXLocalizable]` messages class.

## Customization Projects and Extensions

### Customization projects
All changes ship as a customization project, edited in the Customization Project Editor and exported as a package (a zip with `project.xml` and files). It can contain DAC and graph extension code, screen edits, database scripts and table changes, generic inquiries, reports, site map entries, and web service endpoints. Projects are published to a tenant. Several projects are merged on publish, so conflicts between projects must be handled. Projects are versioned in source control and deployed through CI with command-line or API publishing tools.

### Graph extensions
`public class SOOrderEntry_Extension : PXGraphExtension<SOOrderEntry>` adds or overrides views, actions and event handlers without changing the base code. Override virtual methods with `[PXOverride]` and a base delegate parameter, so the base method can be called or replaced. A static `IsActive()` method controls whether an extension is turned on, for example depending on a feature switch. Extensions of extensions (second level) are possible, for ordering.

### DAC extensions and custom fields
`public sealed class SOOrderExt : PXCacheExtension<SOOrder>` adds fields. By convention custom field names start with `Usr` (for example `UsrDeliveryNote`) so they don't clash with future base fields. Bound custom fields need database columns added through the project (table schema). Access them with `order.GetExtension<SOOrderExt>()` or `cache.GetExtension<SOOrderExt>(order)`. `[PXMergeAttributes]` and `[PXCustomizeBaseAttribute]` or `[PXRemoveBaseAttribute]` change base field attributes.

### Upgrades
Customizations must survive Acumatica upgrades. Prefer extensions and events over copying base code, use `[PXOverride]` instead of rewriting methods, avoid internal APIs, and validate with the Customization Validation tool and Acumatica Acuminator analyzers (a Roslyn analyzer that catches framework anti-patterns, such as queries in `RowSelected` or creating graphs with `new`).

## Processing Screens and Workflows

### Processing screens
`PXProcessing<TDAC>` (or `PXFilteredProcessing<TDAC, TFilter>`) gives Process and Process All buttons and a Selected checkbox. Set the delegate with `SetProcessDelegate(list => ...)`. Process records with a fresh graph instance per record or batch, call `PXProcessing.SetError(i, ex)` or `SetInfo` per row, and keep processing after a single failure. Processing runs asynchronously in a long operation and can be scheduled through Automation Schedules.

### Long operations
`PXLongOperation.StartOperation(graph, () => ...)` (or `LongOperationManager` in newer versions) runs work in the background while the UI shows a progress indicator. Code inside must not use the original graph's UI state; create new graph instances inside the delegate. Actions that call long operations usually return `adapter.Get()`.

### Workflow API
Since 2020 R2, document lifecycles (states, transitions, actions available per state, field states) are defined in code with the Workflow API in a graph extension that overrides `Configure(PXScreenConfiguration config)`. They can also be customized in the Customization Project Editor's workflow designer. This replaced most automation steps. Typical topics: adding a state such as "Pending Approval", conditions, and transitions triggered by actions or events.

### Approvals and notifications
`EPApprovalAutomation` handles approval maps. Business events and notification templates send emails or push notifications based on data changes or schedules.

## Integrations, REST API and Reports

### Contract-based REST API
This is the recommended integration API. Endpoints (for example `Default/24.200.001`) define entities and fields mapped to screens. You can extend an endpoint to expose custom fields or new entities without breaking the base contract. Authentication uses OAuth 2.0 (connected applications) or cookie-based login. Operations: GET with `$filter`, `$expand`, `$select`, `$top`, PUT to create or update (upsert by key fields), DELETE, and invoking actions (`POST .../SalesOrder/ReleaseFromHold`). Long-running actions return 202 and a location to poll. Calls run through the screen's graph logic, so business rules are enforced.

### Other integration options
The screen-based SOAP API is older and tied to screen layout. OData exposes generic inquiries for BI tools (Power BI, Excel). Push notifications send data changes from GIs or built-in definitions to webhooks, message queues, or SignalR. Webhooks (incoming) let external systems call Acumatica handlers that implement `IWebhookHandler`. Integration best practices: use the contract API, page through large data sets, respect API license limits (requests per minute, concurrent requests), and make imports idempotent.

### Generic inquiries and reports
Generic Inquiries (GI) are configurable queries built without code (tables, relations, conditions, grouping, parameters) that show up as screens, side panels, dashboard widgets, or OData feeds. Reports are built in Acumatica Report Designer (`.rpx`) with schema, groups, sections, and parameters. Analytical Report Manager (ARM) is for financial statements. Dashboards combine widgets from GIs.

### Import and export scenarios
Integration scenarios with data providers (Excel, CSV, XML) map source data to screen fields, simulating user input, so business logic runs. They are good for migrations and periodic file-based syncs.
