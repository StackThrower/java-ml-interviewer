# Integrations, REST API and Reports: Webhooks and push notifications

## Push notifications (outbound)
Push notifications send data changes from Acumatica to external destinations. A notification definition is based on a generic inquiry (or a built-in definition) and fires when records in the inquiry's result are inserted, updated or deleted. Destinations include webhooks (HTTP POST to a URL), message queues and SignalR hubs, as well as custom plug-in destinations. The payload contains the changed rows (inserted and deleted collections), so receivers can update their copy.

Design tips: keep the GI narrow (only needed fields and conditions), make receivers idempotent, expect at-least-once delivery and out-of-order arrival, and reconcile periodically.

## Incoming webhooks (inbound)
Acumatica can host webhook endpoints that external systems call. A developer implements a handler class (implementing the `IWebhookHandler` interface) that receives the HTTP request, validates it (secret token or signature), and processes the payload using graphs (for example, creating a payment from a gateway notification). Webhooks are registered in the system with a generated URL, and requests run under a configured user context.

Best practices: authenticate requests, respond quickly (acknowledge and queue heavy work), log payloads for troubleshooting, handle duplicates, and return meaningful HTTP status codes.

## When to use which
- External system needs to know about Acumatica changes → push notifications.
- External system sends events to Acumatica in its own format (payment providers, carriers, e-commerce platforms) → incoming webhooks.
- External system can call Acumatica's API in Acumatica's format → contract-based REST API.

## Interview questions
- How would you notify a warehouse system whenever a shipment is confirmed?
- What should an incoming webhook handler validate?
- What delivery guarantees should receivers of push notifications assume?
