# Java Collections: HashMap internals

## Structure
`HashMap` is an array of buckets (`Node<K,V>[] table`). The bucket index is `(n - 1) & hash`, where `hash = h ^ (h >>> 16)` mixes the high bits of `hashCode()` into the low bits. Because `n` is always a power of two, the bitmask is a fast modulo and the spreading step prevents poor hash codes from clustering into a few buckets.

## Collisions and treeification
Entries in the same bucket form a linked list. When a bucket reaches 8 entries (`TREEIFY_THRESHOLD`) and the table has at least 64 buckets, the list becomes a red-black tree, making worst-case lookups O(log n) instead of O(n). This defends against hash-flooding attacks. A tree shrinks back to a list at 6 entries. If the table is smaller than 64, the map resizes instead of treeifying.

## Resizing
The default capacity is 16 and the load factor is 0.75. When size exceeds `capacity * loadFactor`, the table doubles. Since capacity is a power of two, each entry either stays at index `i` or moves to `i + oldCap`, decided by one bit of the hash, so no rehashing is needed. Pre-size with `HashMap.newHashMap(expected)` (Java 19) to avoid repeated resizes.

## Behavior notes
One `null` key is allowed (stored in bucket 0) and any number of null values. Iteration order is not defined. It is not thread-safe: concurrent puts can lose entries (and before Java 8 could create a cycle causing an infinite loop during resize).

## Interview questions
- Why must the capacity be a power of two?
- What is the complexity of `get` in the worst case before and after Java 8?
- What happens if a key's hash code changes while it's in the map?
