# Web Backends: FastAPI and Django — Authentication and web security

## Authentication options
- **Sessions with cookies:** the server stores the session and the browser sends an `HttpOnly`, `Secure`, `SameSite` cookie. Simple and revocable, and Django's default.
- **JWT access tokens:** stateless, signed (RS256/ES256 with key rotation via JWKS, or HS256 with a shared secret), short-lived (minutes), with refresh tokens for renewal. Validate signature, `exp`, `iss` and `aud`. Revocation is hard, so keep lifetimes short. Don't put secrets in payloads.
- **OAuth2 / OpenID Connect:** delegate login to an identity provider (Auth0, Keycloak, Entra ID, Cognito); use the authorization code flow with PKCE for browser and mobile apps.
- **API keys:** for service-to-service or developer APIs; store only hashes and allow rotation.

## Passwords
Hash with Argon2id or bcrypt (Django defaults to PBKDF2 with high iterations and supports Argon2), never with plain SHA-256. Rate-limit login attempts and support MFA.

## OWASP essentials
- SQL injection: use ORM queries or parameterized SQL; never format user input into SQL strings.
- XSS: Django templates and Jinja2 auto-escape; avoid `mark_safe` / `|safe` on user content; set a Content Security Policy.
- CSRF: Django's middleware protects cookie-authenticated forms; APIs using bearer tokens in headers aren't vulnerable in the same way.
- Broken access control: check object ownership on every request (IDOR), not just authentication.
- SSRF: validate and allowlist URLs fetched on behalf of users.
- Insecure deserialization: never `pickle.loads` or `yaml.load` (non-safe) untrusted input.
- Secrets in environment variables or a secret manager, `DEBUG=False` in production, `ALLOWED_HOSTS` set, HTTPS with HSTS.

## CORS
A browser mechanism controlling which origins may read responses. Configure an explicit allowlist; `allow_origins=["*"]` with credentials isn't allowed and isn't safe.

## Interview questions
- Sessions vs JWTs: trade-offs?
- How do you prevent IDOR vulnerabilities?
- Is CORS a security feature for your API?
