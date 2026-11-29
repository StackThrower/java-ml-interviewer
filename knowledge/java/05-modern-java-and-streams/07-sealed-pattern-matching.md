# Modern Java and Streams: Sealed types and pattern matching

## Pattern matching for instanceof (Java 16)
`if (obj instanceof String s && !s.isBlank()) { use(s); }` tests and casts in one step; `s` is in scope only where the match is known to be true.

## Switch expressions (Java 14)
`switch` can be an expression with arrow labels and no fall-through: `int days = switch (month) { case FEB -> 28; case APR, JUN, SEP, NOV -> 30; default -> 31; };`. Use `yield` to return a value from a block.

## Pattern matching for switch (Java 21)
```java
sealed interface Shape permits Circle, Rect {}
record Circle(double r) implements Shape {}
record Rect(double w, double h) implements Shape {}

double area(Shape s) {
  return switch (s) {
    case Circle c -> Math.PI * c.r() * c.r();
    case Rect(double w, double h) when w == h -> w * w;
    case Rect(double w, double h) -> w * h;
  };
}
```
Features: type patterns, record patterns with destructuring (nested too), guards with `when`, and explicit `case null`. Since `Shape` is sealed, the compiler knows the switch is exhaustive, so no `default` is needed, and adding a new permitted subtype causes compile errors wherever it isn't handled. Unnamed variables `_` (Java 22) ignore components you don't need.

## Why it matters
Sealed interfaces plus records give algebraic data types: modeling results (`Success | Failure`), commands, events, or AST nodes. Pattern matching replaces the visitor pattern and `instanceof` chains with exhaustive, compiler-checked code. Order of cases matters: a more general pattern before a specific one is a compile error (dominance).

## Primitive patterns
Primitive types in patterns are a preview feature in recent JDKs, extending `instanceof` and `switch` to primitives.

## Interview questions
- How do sealed types make switch exhaustive?
- How would you replace a visitor with pattern matching?
- What is a record pattern?
