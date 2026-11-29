# Java Collections: LinkedHashMap LRU cache, WeakHashMap and IdentityHashMap

## LinkedHashMap
Keeps a doubly linked list through its entries in insertion order, or in access order with the constructor `new LinkedHashMap<>(16, 0.75f, true)`. In access order, `get` moves an entry to the end of the list.

## LRU cache in a few lines
```java
class Lru<K, V> extends LinkedHashMap<K, V> {
  private final int max;
  Lru(int max) { super(16, 0.75f, true); this.max = max; }
  @Override protected boolean removeEldestEntry(Map.Entry<K, V> e) { return size() > max; }
}
```
This isn't thread-safe. For production use Caffeine, which offers size and time eviction, near-optimal hit rates (W-TinyLFU) and concurrency. In an interview, a hand-written version uses a `HashMap` plus a doubly linked list for O(1) `get` and `put`.

## WeakHashMap
Keys are held through weak references; when a key is no longer strongly reachable elsewhere, its entry is removed on later map operations. It's useful for attaching metadata to objects you don't own. Pitfalls: values that strongly reference their keys prevent collection, and string literals or boxed small integers never become unreachable. It is not a general-purpose cache, since entries vanish at GC time rather than by policy.

## IdentityHashMap
Compares keys with `==` and `System.identityHashCode`, uses linear probing, and deliberately violates the `Map` contract. It's used for graph traversal, serialization and deep-copy algorithms that must track object identity.

## Interview questions
- Design an O(1) LRU cache.
- Why is `WeakHashMap` not a good cache?
- Where would identity semantics be required?
