# Integrations, REST API and Reports: Troubleshooting integrations

## Common API errors
- **401/403:** expired session or token, wrong tenant, or the integration user lacks access rights to the screen behind the entity.
- **422 or 500 with validation messages:** business logic rejected the data (missing required fields, invalid references such as a nonexistent customer, wrong field order). Error responses include field-level messages; log them fully.
- **429:** API limits reached; throttle and retry with backoff.
- **Session limits:** too many open sessions because of missing logout calls.
- **Timeouts:** long-running actions; use the 202 Accepted polling pattern and increase client timeouts.

## Order of fields matters
Because the API simulates screen input, field order affects defaults: for example, set `CustomerID` before `LocationID`, and `InventoryID` before quantities and prices. Endpoint mappings define field order; when a value gets overwritten by a default, set it later or adjust the mapping.

## Diagnosing
Reproduce the call manually (Postman, the endpoint's Swagger UI), compare with doing the same steps on the screen, check the trace log and Request Profiler for server-side errors and slow queries, and verify custom field exposure (`$custom` or endpoint extension). For webhooks and push notifications, inspect delivery logs and payloads.

## Data issues
Mismatched units of measure, currencies, tax zones, branches, or numbering sequences commonly cause failures; validate master data mapping first.

## Monitoring in production
Log every integration call with correlation IDs, track error rates and latency, alert on spikes, and keep a dead-letter queue of failed messages for replay after fixes.

## Interview questions
- An API call creating sales orders fails with "Customer cannot be empty" even though you sent it. What could be wrong?
- How would you investigate slow REST API responses?
- Why does field order matter in Acumatica API requests?
