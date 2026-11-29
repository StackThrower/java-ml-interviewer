# Core Java and OOP: Immutability and defensive copies

## Rules for an immutable class
Make the class `final` (or give it private constructors with static factories), make all fields `private final`, provide no setters, and never let `this` escape during construction. Any mutable component, such as a `List`, an array or a `java.util.Date`, must be copied on the way in and either copied or wrapped as unmodifiable on the way out.

## Benefits
Immutable objects are thread-safe without locks, because their state cannot change after safe publication through `final` fields. They are safe to use as map keys and set elements, can be cached and shared freely (the flyweight pattern used by `Integer.valueOf` for -128..127), and make code easier to reason about since there is no hidden state change.

## Costs and mitigations
Every "modification" creates a new object, which adds allocation pressure. Young-generation GC makes short-lived objects cheap, and builders or "wither" methods (`withPrice(...)`) keep the API usable. For large structures, persistent data structures share most of their state between versions.

## Unmodifiable is not immutable
`Collections.unmodifiableList(list)` is a read-only view: changes to the backing list still show through. `List.copyOf` and `List.of` create truly immutable copies (and reject nulls). Records are shallowly immutable: a record holding a `List` must copy it in the compact constructor to be deeply immutable.

## What a strong answer includes
The checklist above, defensive copies, the view-versus-copy distinction, and examples from the JDK: `String`, boxed primitives, `java.time` types, `BigDecimal`.
