# Integrations, REST API and Reports: Authentication, sessions and API limits

## Authentication options
- **OAuth 2.0 / OpenID Connect** through connected applications registered in Acumatica: authorization code flow for user-facing apps, resource owner password flow for trusted back-end integrations (deprecated as a general best practice, but common), and implicit or hybrid flows for legacy cases. Tokens come from the instance's identity endpoint (`/identity/connect/token`) and are passed as `Authorization: Bearer <token>`. Refresh tokens extend sessions.
- **Cookie-based login:** `POST /entity/auth/login` with username, password, tenant (company) and optionally branch and locale; subsequent calls send the session cookie. Always call `POST /entity/auth/logout` when finished.

## Why logout matters
Each API session consumes a user session and counts against license limits; integrations that log in repeatedly without logging out exhaust available sessions and get errors until sessions expire. Reuse sessions or tokens across calls.

## License-based limits
Acumatica licenses define API limits: maximum concurrent API requests, requests per minute, and limits related to web service users. Requests over the limit are queued and then rejected (HTTP 429). Integrations should throttle, batch work, retry with backoff, and use filters and `$select` to reduce calls.

## Integration users
Create dedicated integration users with roles limited to required screens (the API respects access rights), use strong secrets stored securely, and audit their activity.

## Tenant and branch
Multi-tenant instances require the tenant name at login; some operations depend on the active branch.

## Interview questions
- Why must REST integrations log out?
- How would you handle 429 errors from Acumatica?
- Which OAuth flow would you use for a back-end sync service?
