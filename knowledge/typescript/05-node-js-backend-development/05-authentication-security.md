# Node.js Backend Development: Authentication and security

## Authentication approaches
- **Sessions:** a random session ID in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie with data in Redis or the database. Easy to revoke and good for first-party web apps.
- **JWT:** signed tokens verified without a database lookup, suited to service-to-service calls and APIs used by multiple clients. Keep access tokens short-lived (5–15 minutes), rotate refresh tokens and store them securely (an `HttpOnly` cookie, not `localStorage`, which is exposed to XSS). Verify signature, `exp`, `iss`, `aud`, and pin the allowed algorithms (`jose` library); never accept `alg: none`.
- **OAuth 2.0 / OpenID Connect:** delegate login to an identity provider using the authorization code flow with PKCE. Libraries: Auth.js, Passport strategies, `openid-client`, or managed services.

## Passwords
Hash with Argon2id or bcrypt (cost tuned to ~100 ms), never with fast hashes. Run hashing off the main thread (bcrypt and argon2 native libraries use the thread pool). Rate-limit login and support MFA.

## Authorization
Check permissions on every request at the resource level ("can this user access order 123?"), not just "is logged in". Centralize rules (RBAC or ABAC, CASL, policy functions) and test them. Missing object-level checks (IDOR) are among the most common API vulnerabilities.

## OWASP essentials for Node
- Injection: parameterized SQL, avoid `eval` / `new Function`, avoid `child_process.exec` with user input (use `execFile` with argument arrays).
- NoSQL injection: validate types so `{ "$gt": "" }` can't sneak into Mongo queries.
- Prototype pollution: don't deep-merge untrusted JSON into objects; validate schemas, use `Object.create(null)` or `Map`.
- SSRF: allowlist outbound hosts for user-provided URLs.
- Path traversal: resolve and verify paths stay within the intended directory.
- Security headers with `helmet`, strict CORS allowlists, rate limiting, and body size limits.
- ReDoS: avoid catastrophic regexes on user input.

## Supply chain
Lock files, `npm ci`, `npm audit` or Snyk, Dependabot or Renovate, minimal dependencies, and caution with install scripts.

## Interview questions
- Where should a browser app store tokens?
- What is prototype pollution?
- How do you prevent IDOR vulnerabilities?
