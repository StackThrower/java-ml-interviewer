# Modern Java and Streams: Optional, used correctly

## Purpose
`Optional<T>` is a return type that makes "may have no result" explicit, as in `findById` or `findFirst`. Its designers intended it mainly for return values, not as a general replacement for `null`.

## Good usage
```java
String city = user.flatMap(User::address).map(Address::city).orElse("unknown");
repo.findById(id).orElseThrow(() -> new NotFoundException(id));
opt.ifPresentOrElse(this::process, this::logMissing);
```
`map` transforms the value, `flatMap` chains functions that themselves return `Optional`, `filter` keeps the value if it matches, `or` (Java 9) supplies another Optional lazily, and `stream()` (Java 9) turns it into a 0- or 1-element stream, handy with `flatMap` over a list of Optionals.

## orElse vs orElseGet
`orElse(createDefault())` always evaluates its argument, even when a value is present. `orElseGet(this::createDefault)` evaluates lazily. Use `orElseGet` for expensive or side-effecting defaults.

## Anti-patterns
- `opt.isPresent() ? opt.get() : x`: use `orElse`.
- Calling `get()` without checking (it's essentially `orElseThrow()`, which is a clearer name).
- Optional fields, method parameters, or collection elements: they add overhead and aren't `Serializable`. Use overloads or nullable parameters with clear documentation instead.
- Returning `null` from a method declared to return `Optional`.
- `Optional<List<T>>`: return an empty list instead.
- Using `Optional` for primitives: use `OptionalInt`, `OptionalLong` or `OptionalDouble`.

## Interview questions
- What's the difference between `orElse` and `orElseGet`?
- Should a JPA entity field be `Optional`?
- `map` vs `flatMap` on `Optional`?
