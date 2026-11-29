# Spring and Spring Boot: Bean lifecycle and scopes

## Lifecycle
1. Bean definitions are loaded (scanning, `@Bean`, auto-configuration). `BeanFactoryPostProcessor`s can modify definitions (for example, resolving `${...}` placeholders).
2. Instantiation via the constructor, then dependency injection.
3. Aware callbacks (`BeanNameAware`, `ApplicationContextAware`).
4. `BeanPostProcessor.postProcessBeforeInitialization`.
5. Initialization: `@PostConstruct`, `InitializingBean.afterPropertiesSet`, custom `initMethod`.
6. `BeanPostProcessor.postProcessAfterInitialization`: this is where AOP proxies are created, so the bean you get injected may be a proxy.
7. On shutdown: `@PreDestroy`, `DisposableBean.destroy`, `destroyMethod`.
`SmartLifecycle` and `ApplicationReadyEvent` are for logic that should run after the whole context is ready.

## Scopes
- `singleton` (default): one instance per container, so it must be thread-safe (stateless services).
- `prototype`: a new instance each time it's requested; Spring doesn't call destroy callbacks for prototypes.
- Web scopes: `request`, `session`, `application`, `websocket`.

## Scope mismatch
Injecting a prototype or request-scoped bean into a singleton injects it once, so the singleton always uses the same instance. Fixes: a scoped proxy (`@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)`, which is the default for `@RequestScope`), `ObjectProvider<T>.getObject()`, or method injection with `@Lookup`.

## Lazy initialization
Singletons are created eagerly at startup by default, which surfaces configuration errors early. `@Lazy` or `spring.main.lazy-initialization=true` speeds startup but delays errors until first use.

## Interview questions
- Where in the lifecycle are proxies created?
- What happens when you inject a request-scoped bean into a singleton?
- Are singleton beans thread-safe?
