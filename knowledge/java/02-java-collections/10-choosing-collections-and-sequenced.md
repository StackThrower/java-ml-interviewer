# Java Collections: Choosing a collection and Sequenced Collections

## Decision guide
- Ordered list with index access → `ArrayList`.
- Stack or FIFO queue → `ArrayDeque`.
- Priority order → `PriorityQueue`.
- Fast lookup by key → `HashMap`; keep insertion order → `LinkedHashMap`; sorted keys or range queries → `TreeMap`.
- Uniqueness → `HashSet` / `LinkedHashSet` / `TreeSet`; enum keys → `EnumMap` / `EnumSet`.
- Concurrent access → `ConcurrentHashMap`, `ConcurrentLinkedQueue`, blocking queues, `CopyOnWriteArrayList` for read-mostly.
- Fixed data → `List.of` / `Map.of`.

## Complexity cheat sheet
| Operation | ArrayList | LinkedList | HashMap | TreeMap | PriorityQueue |
|---|---|---|---|---|---|
| get by index/key | O(1) | O(n) | O(1) avg | O(log n) | — |
| add at end / put | O(1) amortized | O(1) | O(1) avg | O(log n) | O(log n) |
| remove middle / remove key | O(n) | O(n) find + O(1) | O(1) avg | O(log n) | O(n) arbitrary |

## Sequenced Collections (Java 21)
JEP 431 added `SequencedCollection`, `SequencedSet` and `SequencedMap` to unify collections with a defined encounter order. New methods: `getFirst`, `getLast`, `addFirst`, `addLast`, `removeFirst`, `removeLast` and `reversed()` (a view). Maps get `firstEntry`, `lastEntry`, `pollFirstEntry`, `putFirst`, `sequencedKeySet` and more. `List`, `Deque`, `LinkedHashSet`, `SortedSet`, `LinkedHashMap` and `SortedMap` all fit in. Before this, getting the last element of a `LinkedHashSet` required iterating the whole set.

## Memory considerations
Boxed collections are heavy: a `HashMap<Integer, Integer>` entry costs roughly 50+ bytes. For large primitive data, consider arrays or primitive collections (Eclipse Collections, fastutil).

## What a strong answer includes
Picking by access pattern, honest complexity, memory awareness, and knowledge of Java 21 sequenced APIs.
