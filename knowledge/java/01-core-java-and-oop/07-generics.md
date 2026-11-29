# Core Java and OOP: Generics, type erasure and wildcards

## Type erasure
Generic type parameters exist only at compile time. The compiler checks types, inserts casts and erases `List<String>` to `List` in bytecode. Consequences: you can't write `new T()`, `new T[]`, `instanceof List<String>` or overload methods that differ only by type argument, and `List<String>.class` does not exist. Bridge methods are generated to keep polymorphism working after erasure.

## Invariance
`List<Integer>` is not a `List<Number>`, even though `Integer` is a `Number`. If it were, you could add a `Double` to a list of integers. Arrays are covariant (`Integer[]` is a `Number[]`) and fail at runtime with `ArrayStoreException` instead.

## Wildcards and PECS
"Producer extends, consumer super." `List<? extends Number>` can be read as `Number` but you can't add to it (except `null`). `List<? super Integer>` accepts `Integer` writes but reads only as `Object`. `Collections.copy(List<? super T> dest, List<? extends T> src)` is the canonical example. Unbounded `List<?>` means "some unknown type".

## Bounded type parameters
`<T extends Comparable<? super T>> T max(Collection<? extends T> c)` shows a bound on the type parameter itself. Multiple bounds use `&`: `<T extends Number & Comparable<T>>`.

## Raw types and heap pollution
Raw types (`List` without a type argument) disable checking and exist only for backward compatibility. Generic varargs can cause heap pollution; `@SafeVarargs` documents that a method handles them safely.

## What a strong answer includes
Erasure and its consequences, invariance versus array covariance, PECS with an example, and how to work around erasure with `Class<T>` tokens.
