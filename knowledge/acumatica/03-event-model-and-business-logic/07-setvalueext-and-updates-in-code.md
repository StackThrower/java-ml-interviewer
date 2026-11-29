# Event Model and Business Logic: Changing data from code correctly

## Choose the right method
| Goal | Use |
|---|---|
| Change a field as if a user typed it | `cache.SetValueExt<Field>(row, value)` |
| Re-run defaulting for a field | `cache.SetDefaultExt<Field>(row)` |
| Assign without events (rare, deliberate) | `cache.SetValue<Field>(row, value)` or the property, followed by `cache.Update(row)` if the record must be marked updated |
| Update several fields and raise row events | copy → set properties → `cache.Update(copy)` |
| Insert a new record | `view.Insert(new SOLine { ... })`, then use the returned object |

## Why it matters
Assigning properties directly doesn't raise field events: dependent defaults, prices, taxes, totals and validations won't run, leaving inconsistent data. `SetValueExt` triggers the full chain. Conversely, calling `SetValueExt` inside FieldUpdated for the same field can recurse.

## Order of operations when creating documents in code
Set key-driving fields first (order type, customer) so defaults cascade correctly, then insert the header, then set dependent fields, then insert lines (inventory item before quantity so the price and UOM default properly), then save:
```csharp
var graph = PXGraph.CreateInstance<SOOrderEntry>();
var order = graph.Document.Insert(new SOOrder { OrderType = "SO" });
order.CustomerID = customerID;
order = graph.Document.Update(order);
var line = graph.Transactions.Insert(new SOLine());
graph.Transactions.Cache.SetValueExt<SOLine.inventoryID>(line, itemID);
graph.Transactions.Cache.SetValueExt<SOLine.orderQty>(line, 5m);
graph.Transactions.Update(line);
graph.Save.Press();
```
This mirrors what a user does on the screen, so the same business rules apply.

## Working with returned objects
`Insert` and `Update` return the cached instance; keep using it rather than the object you passed in, which may be a stale copy.

## Interview questions
- What's wrong with setting `line.OrderQty = 5` directly and saving?
- In what order would you fill fields when creating a sales order in code?
- Why use the object returned by `Insert`?
