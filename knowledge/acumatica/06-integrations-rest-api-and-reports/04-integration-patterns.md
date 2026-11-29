# Integrations, REST API and Reports: Integration patterns and best practices

## Common integration scenarios
E-commerce (orders in, inventory and prices out), CRM sync, payment gateways, shipping carriers, EDI with trading partners, banking feeds, warehouse management systems, BI and data warehouses, and marketplaces. Acumatica provides built-in commerce connectors for some platforms; custom integrations use the REST API, webhooks, push notifications, OData and scheduled imports.

## Design principles
- **Use the contract-based API** for writes so business logic runs.
- **Idempotency:** store external IDs (in custom fields or cross-reference tables) and check them before creating records; retries must not create duplicates.
- **Incremental sync:** filter by `LastModifiedDateTime` for pulls, or use push notifications for change events instead of polling everything.
- **Batching and throttling:** respect API request limits; paginate large queries with `$top`/`$skip`; process in batches with backoff on 429s.
- **Error handling:** log request and response details, distinguish validation errors (fix data) from transient errors (retry), and alert on persistent failures.
- **Master data ownership:** decide which system owns which data (customers, items, prices) to avoid update loops.
- **Middleware:** integration platforms (iPaaS) or a custom service handle transformation, queuing and monitoring outside Acumatica.

## Inbound vs outbound
Inbound: external systems call the REST API or webhooks. Outbound: push notifications, business events calling import scenarios, or custom code in Acumatica calling external APIs (preferably asynchronously from processing or after commit, with retries).

## Security
Least-privilege integration users, secrets in secure storage, HTTPS only, and validation of incoming webhook signatures.

## Interview questions
- How would you integrate an online store with Acumatica for orders and stock levels?
- How do you avoid duplicate orders when the store retries?
- Polling vs push notifications for change detection?
