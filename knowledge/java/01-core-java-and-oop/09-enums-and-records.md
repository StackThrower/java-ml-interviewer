# Core Java and OOP: Enums and records

## Enums
An enum is a class with a fixed set of singleton instances. Enums can have fields, constructors, methods and per-constant method bodies (constant-specific behavior), and can implement interfaces. `values()`, `valueOf()` and `ordinal()` are generated; don't persist `ordinal()` because reordering constants breaks the data. `EnumMap` and `EnumSet` are array- and bit-vector-backed and very fast.

## Enum singleton
A single-element enum is the simplest thread-safe singleton that is also safe against reflection and serialization attacks, as recommended in *Effective Java*.

## Records (Java 16)
`record Point(int x, int y) {}` declares a transparent, shallowly immutable data carrier. The compiler generates private final fields, a canonical constructor, accessors (`x()`, not `getX()`), and `equals`, `hashCode` and `toString` based on all components. Records are implicitly final and can't extend other classes, but they can implement interfaces and have static fields and extra methods.

## Compact constructors
Validation and normalization go in a compact constructor: `record Range(int lo, int hi) { Range { if (lo > hi) throw new IllegalArgumentException(); } }`. Copy mutable components there (`items = List.copyOf(items);`) for deep immutability.

## Records in practice
Good for DTOs, value objects, map keys, multiple return values and pattern matching (record patterns, Java 21). They are a poor fit for JPA entities, which need a no-arg constructor, mutability and proxies.

## What a strong answer includes
What records generate, their restrictions, compact constructors, the JPA caveat, and enum features beyond simple constants.
