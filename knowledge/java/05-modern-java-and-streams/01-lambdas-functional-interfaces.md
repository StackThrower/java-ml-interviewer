# Modern Java and Streams: Lambdas and functional interfaces

## Functional interfaces
A functional interface has exactly one abstract method (default and static methods don't count); `@FunctionalInterface` makes the compiler check it. Core types in `java.util.function`: `Function<T,R>`, `BiFunction`, `Supplier<T>`, `Consumer<T>`, `Predicate<T>`, `UnaryOperator<T>`, `BinaryOperator<T>`, plus primitive specializations (`IntFunction`, `ToIntFunction`, `IntPredicate`, `IntBinaryOperator`) that avoid boxing.

## Lambdas under the hood
A lambda isn't an anonymous inner class. It compiles to a private method plus an `invokedynamic` call site bootstrapped by `LambdaMetafactory`, which creates the implementation at runtime. Non-capturing lambdas are typically cached as singletons. `this` inside a lambda refers to the enclosing instance, unlike in anonymous classes.

## Capturing
Lambdas can capture only effectively final local variables (a copy of the value is captured). To accumulate state, use a stream reduction or an `AtomicInteger` rather than mutating captured variables; mutating shared state from lambdas breaks in parallel streams.

## Method references
Four kinds: static (`Integer::parseInt`), bound instance (`System.out::println`, `str::startsWith`), unbound instance (`String::length`, where the first parameter is the receiver), and constructor (`ArrayList::new`).

## Composition
`Function.andThen` / `compose`, `Predicate.and` / `or` / `negate` / `Predicate.not(String::isBlank)`, and `Comparator.comparing(...).thenComparing(...)`.

## Checked exceptions
Standard functional interfaces can't throw checked exceptions. Options: wrap in an unchecked exception, write a custom functional interface that declares `throws`, or use a small helper that adapts a throwing function.

## Interview questions
- How is a lambda different from an anonymous class?
- Why must captured variables be effectively final?
- Explain the four kinds of method references.
