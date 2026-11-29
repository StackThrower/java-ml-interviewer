# Spring and Spring Boot: Auto-configuration and starters

## What Spring Boot adds
Opinionated defaults, starter dependencies, auto-configuration, an embedded server (Tomcat by default, Jetty or Undertow optional), externalized configuration, Actuator, and executable fat JARs. `@SpringBootApplication` combines `@Configuration`, `@EnableAutoConfiguration` and `@ComponentScan` from the main class's package down.

## How auto-configuration works
Auto-configuration classes are listed in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` (replacing `spring.factories` in Boot 2.7/3). Each is an `@AutoConfiguration` class guarded by conditions:
- `@ConditionalOnClass(DataSource.class)`: the library is on the classpath.
- `@ConditionalOnMissingBean`: only if you haven't defined your own bean, which is how user configuration overrides defaults.
- `@ConditionalOnProperty("feature.enabled")`, `@ConditionalOnWebApplication`, `@ConditionalOnBean`.
Run with `--debug` (or check the Actuator `conditions` endpoint) to see the condition evaluation report explaining why each configuration did or didn't apply.

## Starters
A starter like `spring-boot-starter-web` is a dependency bundle with compatible versions managed by the Boot BOM, so you rarely specify versions. Custom starters pair an autoconfigure module with a starter module.

## Disabling and overriding
Define your own bean to back off a default, set properties (`spring.datasource.*`), or exclude a configuration: `@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)`.

## Spring Boot 3 changes
Requires Java 17 and Jakarta EE 9+ (`javax.*` → `jakarta.*` packages), built on Spring Framework 6. It adds AOT processing and GraalVM native images, Micrometer Observation for metrics and tracing, `ProblemDetail` (RFC 7807/9457) error responses, and virtual-thread support (3.2+).

## Interview questions
- How does Spring Boot decide to configure a `DataSource`?
- How do you override an auto-configured bean?
- What problems do starters solve?
