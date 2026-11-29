# Spring and Spring Boot: Configuration, profiles, Actuator and observability

## Externalized configuration
Properties come from many sources with a defined precedence: command-line arguments override environment variables, which override profile-specific files (`application-prod.yml`), which override `application.yml`. Environment variables use relaxed binding (`SPRING_DATASOURCE_URL` maps to `spring.datasource.url`). `spring.config.import` loads extra sources (config trees for Kubernetes secrets, Vault, Config Server).

## Type-safe properties
```java
@ConfigurationProperties(prefix = "payments")
@Validated
record PaymentProps(@NotBlank String apiUrl, Duration timeout, int maxRetries) {}
```
Register with `@EnableConfigurationProperties` or `@ConfigurationPropertiesScan`. This beats scattered `@Value` annotations: it's validated, typed (durations, data sizes), documented through metadata, and immutable with records.

## Profiles
`spring.profiles.active=prod` activates `application-prod.yml` and `@Profile("prod")` beans. Keep profiles for environment differences, not feature toggles, and keep secrets out of the repository.

## Actuator
Production endpoints: `/actuator/health` (with liveness and readiness groups for Kubernetes probes), `info`, `metrics`, `prometheus`, `env`, `loggers` (change log levels at runtime), `threaddump`, `heapdump`, `conditions`. Expose only what's needed (`management.endpoints.web.exposure.include`), secure the rest, and consider a separate management port.

## Observability
Micrometer provides a vendor-neutral metrics facade (timers, counters, gauges) with exporters for Prometheus, Datadog and others. Spring Boot 3 uses the Micrometer Observation API and Micrometer Tracing (with OpenTelemetry or Brave) for distributed tracing; trace and span IDs propagate through HTTP clients and appear in logs via MDC. Structured logging (JSON) is built in since Boot 3.4.

## Interview questions
- How do you configure the same app for dev and prod?
- What do liveness and readiness probes check, and why are they separate?
- How would you trace a request across three services?
