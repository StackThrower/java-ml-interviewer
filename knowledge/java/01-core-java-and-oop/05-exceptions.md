# Core Java and OOP: Exception handling

## Hierarchy
`Throwable` splits into `Error` (JVM problems such as `OutOfMemoryError`, usually not caught) and `Exception`. `RuntimeException` and its subclasses are unchecked; all other exceptions are checked and must be declared or handled. Checked exceptions model recoverable conditions; unchecked exceptions usually signal bugs (`NullPointerException`, `IllegalArgumentException`).

## try-with-resources
Any `AutoCloseable` declared in the `try (...)` header is closed automatically in reverse order. If both the body and `close()` throw, the body's exception is propagated and the close exception is attached as a suppressed exception (`getSuppressed()`). This replaced error-prone `finally` blocks.

## Good practices
Don't swallow exceptions (an empty `catch`). Wrap low-level exceptions with context and keep the cause: `throw new OrderException("order " + id, e)`. Catch the most specific type you can handle. Don't use exceptions for normal control flow; they are expensive mainly because of stack trace capture. Avoid `return` in `finally`, since it discards exceptions. Log or rethrow, not both, to avoid duplicate logs.

## Checked exceptions debate
Checked exceptions make failure part of the API, but they compose poorly with lambdas and streams, which is why many libraries (Spring, Hibernate) use unchecked exceptions. A balanced answer acknowledges both sides.

## Interview questions
- What is a suppressed exception?
- Does `finally` always run? (Not on `System.exit`, JVM crash or an infinite loop in `try`.)
- How do you handle a checked exception inside a stream lambda?
