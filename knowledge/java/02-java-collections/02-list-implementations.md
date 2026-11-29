# Java Collections: ArrayList vs LinkedList and other lists

## ArrayList
Backed by an `Object[]`. `get(i)` is O(1). Appending is amortized O(1): when full, the array grows by about 50% and elements are copied. Inserting or removing in the middle is O(n) because elements shift, but `System.arraycopy` is very fast and memory is contiguous, so it stays cache-friendly. Use `ensureCapacity` or the capacity constructor when the size is known.

## LinkedList
A doubly linked list that also implements `Deque`. Insertion at a known node is O(1), but reaching that node is O(n), and `get(i)` is O(n). Each element costs a node object with two pointers, which means more memory and poor cache locality. In benchmarks `ArrayList` usually beats `LinkedList` even for middle inserts, and `ArrayDeque` beats it as a queue. It is rarely the right choice.

## Removal while iterating
Removing inside a for-each loop throws `ConcurrentModificationException`. Use `iterator.remove()` or `list.removeIf(predicate)`, which is O(n) overall for `ArrayList` instead of O(n²).

## Other lists
- `CopyOnWriteArrayList`: every write copies the array; reads are lock-free and iterators are snapshots. Good for read-mostly data such as listener lists.
- `List.of(...)` / `List.copyOf(...)`: immutable, null-hostile.
- `Arrays.asList(...)`: fixed-size view over an array; `set` works but `add` and `remove` throw.
- `Vector` / `Stack`: legacy synchronized classes; avoid.

## What a strong answer includes
Complexity with nuance (cache locality, amortized growth), why `LinkedList` underperforms, safe removal, and the `Arrays.asList` trap.
