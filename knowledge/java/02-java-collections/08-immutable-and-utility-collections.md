# Java Collections: Immutable collections and utility methods

## Factory methods (Java 9+)
`List.of`, `Set.of` and `Map.of` (up to 10 pairs; `Map.ofEntries` for more) create compact immutable collections. They reject `null` elements, keys and values; `Set.of` and `Map.of` also reject duplicates at creation. Mutators throw `UnsupportedOperationException`. `List.copyOf` returns the same instance if the argument is already immutable, otherwise a copy.

## Unmodifiable views
`Collections.unmodifiableList(list)` wraps a list and blocks writes through the wrapper, but changes to the underlying list remain visible. Use it to expose internal state read-only without copying; use `copyOf` when you need a snapshot.

## Stream collectors
`Stream.toList()` (Java 16) returns an unmodifiable list that allows nulls. `Collectors.toList()` makes no guarantees about mutability (in practice an `ArrayList`). `Collectors.toUnmodifiableList()` rejects nulls.

## Collections and Arrays utilities
`Collections.sort`, `binarySearch` (on sorted lists), `reverse`, `shuffle`, `frequency`, `nCopies`, `emptyList`, `singletonList`, `synchronizedList`, `checkedList` (runtime type checks). `Arrays.sort` uses dual-pivot quicksort for primitives and TimSort (stable) for objects. `Arrays.asList` is a fixed-size view, and `Arrays.stream`, `fill`, `equals`, `hashCode`, `mismatch` round out the toolkit.

## Interview questions
- Is `Collections.unmodifiableList` immutable?
- Why does `List.of(1, null)` throw?
- Why is TimSort used for objects but not primitives? (Stability matters for objects; for primitives equal values are indistinguishable.)
