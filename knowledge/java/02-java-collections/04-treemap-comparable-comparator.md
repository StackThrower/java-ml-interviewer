# Java Collections: TreeMap, Comparable and Comparator

## TreeMap
A red-black tree that keeps keys sorted. `get`, `put` and `remove` are O(log n). It implements `NavigableMap`: `floorKey`, `ceilingEntry`, `firstEntry`, `pollFirstEntry`, `headMap`, `tailMap`, `subMap` and `descendingMap`. Typical uses: range queries, time-based lookups ("price effective at time t" via `floorEntry(t)`), leaderboards, and scheduling.

## Comparable
`Comparable<T>` defines a natural ordering via `compareTo`. It should be consistent with `equals` (`compareTo == 0` exactly when `equals` is true); `BigDecimal` is the famous exception (`2.0` and `2.00` compare equal but aren't `equals`), so it behaves differently in `TreeSet` versus `HashSet`.

## Comparator
A separate ordering strategy, usually built with combinators: `Comparator.comparing(Person::lastName).thenComparing(Person::firstName).reversed()`, `Comparator.nullsFirst(...)`, `comparingInt` to avoid boxing. Never implement comparison as `a - b`, because integer overflow produces wrong signs; use `Integer.compare(a, b)`.

## Null handling
`TreeMap` with natural ordering throws `NullPointerException` for null keys. A comparator wrapped in `nullsFirst` can allow them.

## Concurrent alternative
`ConcurrentSkipListMap` is the thread-safe sorted map, with O(log n) expected operations and lock-free reads.

## Interview questions
- When would you use `TreeMap` over `HashMap` despite the slower operations?
- Why is `(a, b) -> a - b` a buggy comparator?
- What breaks if `compareTo` is inconsistent with `equals`?
