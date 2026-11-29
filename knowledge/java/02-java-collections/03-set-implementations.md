# Java Collections: Set implementations

## HashSet
A `HashSet` is a wrapper around a `HashMap` whose values are a shared dummy object. `add`, `remove` and `contains` are O(1) on average and depend on good `hashCode`/`equals`. Iteration order is unspecified.

## LinkedHashSet
Backed by a `LinkedHashMap`, it maintains insertion order through a doubly linked list across entries. It costs slightly more memory than `HashSet` and is useful for de-duplicating while keeping order: `new LinkedHashSet<>(list)`.

## TreeSet
Backed by a `TreeMap` (red-black tree). Operations are O(log n) and elements are sorted by natural order or a `Comparator`. It implements `NavigableSet`: `floor`, `ceiling`, `higher`, `lower`, `headSet`, `tailSet`, `subSet`, `descendingSet`. Uniqueness is decided by `compareTo`/`compare` returning 0, not by `equals`, so a comparator inconsistent with `equals` can silently drop elements.

## EnumSet
A bit vector (a single `long` for up to 64 constants). Extremely fast and compact; it replaces bit flags. Create with `EnumSet.of`, `noneOf`, `allOf` or `range`.

## Concurrent and immutable sets
`ConcurrentHashMap.newKeySet()` for a concurrent hash set, `ConcurrentSkipListSet` for a concurrent sorted set, `CopyOnWriteArraySet` for small read-mostly sets. `Set.of(...)` is immutable, rejects nulls and throws on duplicate elements at creation; its iteration order is deliberately randomized between JVM runs.

## Interview questions
- How do you get a sorted set of strings ignoring case, and what happens to "a" and "A"?
- Which set would you use for a fixed set of permissions?
