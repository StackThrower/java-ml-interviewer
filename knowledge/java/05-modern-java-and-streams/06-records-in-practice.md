# Modern Java and Streams: Records as data carriers

## Declaration and generated members
`record Money(BigDecimal amount, Currency currency) {}` produces private final fields, a canonical constructor, accessors `amount()` and `currency()`, and `equals`, `hashCode` and `toString` based on all components. Records are implicitly `final` and extend `java.lang.Record`. They can't declare instance fields beyond their components but can have static fields, static and instance methods, nested types, and can implement interfaces.

## Constructors
A compact canonical constructor validates or normalizes without repeating assignments:
```java
record Email(String value) {
  Email { Objects.requireNonNull(value); value = value.toLowerCase(Locale.ROOT); }
}
```
Additional constructors must delegate to the canonical one with `this(...)`.

## Where they fit
DTOs and API request/response bodies (Jackson supports records since 2.12), value objects, composite map keys, tuple-like local results (local records inside a method), events and messages, and projections in Spring Data. They work well with pattern matching through record patterns.

## Where they don't
JPA entities need a no-arg constructor, mutable state and non-final classes for proxies, so records don't fit (they do work as Embeddables in Hibernate 6.2+ and as query projections). Records aren't meant for objects with identity or lifecycle.

## Shallow immutability
A record with a `List` component exposes the same mutable list unless the constructor copies it with `List.copyOf`. Arrays in records compare by reference in the generated `equals`, which is a common surprise.

## Serialization
Records serialize via their canonical constructor, so validation runs on deserialization, which makes them safer than ordinary classes.

## Interview questions
- What does the compiler generate for a record?
- Can a record have a mutable field?
- Why are records poor JPA entities?
