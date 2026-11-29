# Integrations, REST API and Reports: The contract-based REST API

## Concept
The contract-based API exposes entities (Customer, SalesOrder, StockItem, Invoice, and more) defined in versioned web service endpoints (for example `Default/24.200.001`). An endpoint maps entity fields to screen fields, so calls go through the same graphs and business logic as the UI. Because the contract is versioned and independent of screen layout, integrations survive UI changes and upgrades better than the older screen-based API.

## URLs and operations
`https://<instance>/entity/<endpoint>/<version>/<Entity>`:
- `GET .../SalesOrder?$filter=Status eq 'Open'&$expand=Details&$select=OrderNbr,CustomerID&$top=100&$skip=0` — query with OData-style parameters.
- `GET .../SalesOrder/SO/SO000123` — get by key values; `GET .../SalesOrder/<id>` by GUID.
- `PUT .../SalesOrder` — create or update (upsert); key fields in the body decide which.
- `DELETE .../SalesOrder/SO/SO000123`.
- `POST .../SalesOrder/ReleaseFromHold` — invoke an action with the entity (and parameters) in the body.
Field values are wrapped: `{ "CustomerID": { "value": "C000001" } }`. Detail collections (`Details`) are arrays of such objects.

## Expand and custom fields
`$expand` loads detail and linked entities, which aren't returned by default. Fields not in the endpoint can be requested with `$custom` (for example, `$custom=Document.UsrDeliveryNote`) and appear in a `custom` section, or the endpoint can be extended to include them properly.

## Files and attachments
Attach files with `PUT .../files/<FileName>` on a record's file URL from the `files` collection.

## Long-running actions
Actions that start long operations return 202 Accepted with a `Location` header; poll that URL until it returns 204 (done), handling errors returned if the operation failed.

## Interview questions
- Why is the contract-based API preferred over the screen-based API?
- How do you retrieve a sales order with its lines?
- How do you read a custom field via REST?
