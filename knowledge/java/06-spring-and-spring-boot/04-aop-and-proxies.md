# Spring and Spring Boot: AOP and proxies

## Concepts
Aspect-oriented programming modularizes cross-cutting concerns: transactions, security, caching, logging, metrics, retries. Vocabulary: an aspect contains advice (`@Before`, `@After`, `@AfterReturning`, `@AfterThrowing`, `@Around`) applied at join points (method executions in Spring AOP) selected by pointcuts such as `@Around("@annotation(com.acme.Timed)")` or `execution(* com.acme.service..*(..))`.

## Proxy-based implementation
Spring AOP wraps beans in runtime proxies. A JDK dynamic proxy implements the bean's interfaces; a CGLIB proxy subclasses the class. Spring Boot defaults to CGLIB (`proxyTargetClass=true`). `@Transactional`, `@Cacheable`, `@Async`, `@PreAuthorize` and `@Retryable` all work this way.

## The self-invocation pitfall
A call from one method of a bean to another method on `this` bypasses the proxy, so the annotation on the called method is ignored:
```java
public void placeOrder() { saveAudit(); } // @Transactional(REQUIRES_NEW) on saveAudit is ignored
```
Fixes: move the method to another bean (cleanest), inject the bean's own proxy (`@Lazy` self-injection), or use `TransactionTemplate` programmatically.

## Other proxy limitations
CGLIB can't proxy `final` classes or methods, and annotations on `private` methods have no effect (proxied methods should be public). Kotlin classes are final by default, hence the `kotlin-spring` plugin. Full AspectJ weaving (compile-time or load-time) removes these limits but adds build complexity.

## Writing an aspect
```java
@Aspect @Component
class TimingAspect {
  @Around("@annotation(Timed)")
  Object time(ProceedingJoinPoint pjp) throws Throwable {
    long t = System.nanoTime();
    try { return pjp.proceed(); } finally { log(pjp.getSignature(), System.nanoTime() - t); }
  }
}
```

## Interview questions
- Why doesn't `@Transactional` work when calling a method in the same class?
- JDK proxy vs CGLIB?
- Name three Spring features built on AOP.
