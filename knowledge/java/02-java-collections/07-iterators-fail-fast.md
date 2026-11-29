# Java Collections: Fail-fast and weakly consistent iterators

## Fail-fast iterators
`ArrayList`, `HashMap` and other non-concurrent collections keep a `modCount` counter incremented on every structural modification (add, remove, resize; not `set`). The iterator stores the expected count and throws `ConcurrentModificationException` on `next()` if it changed. This is a best-effort bug detector, not a thread-safety guarantee, and it happens even in single-threaded code.

## Common single-threaded trap
```java
for (String s : list) if (s.isEmpty()) list.remove(s); // throws CME
```
Fixes: `list.removeIf(String::isEmpty)`, an explicit `Iterator` with `it.remove()`, iterating over a copy, or collecting results into a new list. Interestingly, removing the second-to-last element doesn't throw, because `hasNext()` returns false before the check runs, which is a good example of "best effort".

## Weakly consistent iterators
Concurrent collections (`ConcurrentHashMap`, `ConcurrentLinkedQueue`, `ConcurrentSkipListMap`) never throw CME. They traverse elements as they existed at some point and may or may not reflect later changes.

## Snapshot iterators
`CopyOnWriteArrayList` iterators work on the array as it was when the iterator was created. They never see later writes, and `iterator.remove()` is unsupported.

## Spliterator
`Spliterator` is the iterator behind streams. It can split itself for parallel processing and reports characteristics such as `SIZED`, `ORDERED`, `DISTINCT` and `IMMUTABLE`, which streams use to optimize.

## What a strong answer includes
`modCount` mechanics, that CME is not only a multithreading problem, the correct removal idioms, and how concurrent iterators differ.
