# Spring and Spring Boot: Spring Security

## Architecture
Requests pass through `DelegatingFilterProxy` → `FilterChainProxy` → one or more `SecurityFilterChain`s, each a list of filters (CSRF, authentication, exception translation, authorization). Authentication produces an `Authentication` stored in the `SecurityContextHolder` (thread-local by default). An `AuthenticationManager` delegates to `AuthenticationProvider`s; `UserDetailsService` loads users; `PasswordEncoder` (BCrypt or Argon2, never plain text or MD5) checks passwords.

## Configuration (Spring Security 6)
```java
@Bean SecurityFilterChain api(HttpSecurity http) throws Exception {
  return http
    .authorizeHttpRequests(a -> a.requestMatchers("/actuator/health").permitAll()
                                 .requestMatchers(HttpMethod.POST, "/api/admin/**").hasRole("ADMIN")
                                 .anyRequest().authenticated())
    .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
    .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
    .build();
}
```
`WebSecurityConfigurerAdapter` was removed; use component-based `SecurityFilterChain` beans.

## JWT resource server
The API validates bearer tokens (signature via the issuer's JWKS, expiry, audience) and maps scopes or claims to authorities. Tokens are stateless, so revocation needs short lifetimes plus refresh tokens. Don't store sensitive data in JWT payloads; they're only encoded, not encrypted.

## Method security
`@EnableMethodSecurity` with `@PreAuthorize("hasRole('ADMIN') or #userId == authentication.name")` for fine-grained, object-level checks. It's proxy-based, so the self-invocation caveat applies.

## CSRF and CORS
CSRF protection matters for cookie/session-authenticated browsers. Stateless APIs using bearer tokens usually disable it. CORS is configured with a `CorsConfigurationSource`; it's a browser policy, not an authorization mechanism.

## Interview questions
- Explain the Spring Security filter chain.
- When is it safe to disable CSRF?
- How would you secure a microservice with JWT?
