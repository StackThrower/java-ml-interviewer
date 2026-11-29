# Core Java and OOP: SOLID principles and common design patterns

## SOLID
- **Single responsibility:** a class has one reason to change.
- **Open/closed:** extend behavior by adding code (new implementations) rather than editing existing code.
- **Liskov substitution:** subtypes honor the parent's contract.
- **Interface segregation:** many small interfaces beat one large one that forces empty implementations.
- **Dependency inversion:** depend on abstractions; high-level policy shouldn't import low-level details. Dependency injection frameworks such as Spring apply this.

## Singleton
Options: eager static field, lazy holder class (`private static class Holder { static final X INSTANCE = new X(); }`, thread-safe through class initialization), double-checked locking (requires a `volatile` field), or an enum. In application code, a DI container's singleton scope is usually better because it keeps classes testable.

## Builder
Used for objects with many optional parameters, avoiding telescoping constructors. It pairs well with immutability: the builder is mutable, `build()` produces an immutable object and validates it.

## Strategy, factory, observer, decorator
Strategy swaps algorithms behind an interface (often just a lambda now). Factory methods (`List.of`, `Optional.of`) hide which class is created. Observer is listener registration (beware listener leaks). Decorator wraps an object to add behavior, as `java.io` streams do (`new BufferedInputStream(new FileInputStream(f))`).

## Interview questions
- Implement a thread-safe lazy singleton. Why is `volatile` needed in double-checked locking?
- Which patterns appear in the JDK or Spring? (Proxy for AOP, template method in `JdbcTemplate`, factory beans.)

## What a strong answer includes
Concrete examples instead of definitions, awareness that lambdas replace many classic patterns, and knowing when a pattern is overkill.
