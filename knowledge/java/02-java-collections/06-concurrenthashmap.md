# Java Collections: ConcurrentHashMap

## How it works (Java 8+)
There is no global lock. Inserting into an empty bin uses a CAS. Inserting into a non-empty bin locks only that bin's head node with `synchronized`. Reads are lock-free and rely on `volatile` reads of the table and nodes. Bins treeify like in `HashMap`. Resizing is cooperative: threads that encounter a resize help move bins. Java 7 used a fixed number of `Segment` locks instead.

## Atomic compound operations
`get`-then-`put` from two threads is a race even on a concurrent map. Use atomic methods instead: `putIfAbsent`, `computeIfAbsent(key, k -> new ArrayList<>())`, `compute`, `merge(key, 1, Integer::sum)` for counters, and `replace(key, old, new)`. The mapping function in `compute*` runs while the bin is locked, so keep it short, and never modify the same map from inside it.

## Restrictions
Null keys and values are forbidden, because `get` returning `null` would be ambiguous between "absent" and "mapped to null" in a concurrent setting. `size()` is an estimate under concurrent modification; `mappingCount()` returns a `long`.

## Iteration
Iterators are weakly consistent: they never throw `ConcurrentModificationException` and reflect some state at or after their creation. Bulk operations (`forEach`, `reduce`, `search` with a parallelism threshold) can run in parallel.

## Compared with alternatives
`Collections.synchronizedMap` and `Hashtable` lock the whole map for every operation, and iteration still requires manual synchronization. `ConcurrentSkipListMap` is the sorted concurrent alternative.

## Interview questions
- Why is `if (!map.containsKey(k)) map.put(k, v)` unsafe?
- Why are nulls not allowed?
- How would you count word frequencies concurrently? (`merge` or `LongAdder` values.)
