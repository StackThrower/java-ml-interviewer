# Built-in Data Structures: Choosing the right structure

## Decision guide
- Ordered, indexable, mostly appended → `list`.
- FIFO queue or both-ends operations → `collections.deque`.
- Priority order → `heapq` (or `queue.PriorityQueue` across threads).
- Key-value lookup → `dict`; counting → `Counter`; grouping → `defaultdict(list)`.
- Membership tests, de-duplication, set algebra → `set` / `frozenset`.
- Fixed records → `tuple`, `NamedTuple`, or a frozen `dataclass`.
- Sorted data with frequent inserts → `sortedcontainers`; static sorted data → list plus `bisect`.
- Large numeric arrays → `array` or NumPy; tabular data → pandas or Polars.
- Binary data → `bytes`, `bytearray`, `memoryview`.

## Complexity cheat sheet
| Structure | Lookup | Insert | Delete | Notes |
|---|---|---|---|---|
| list | O(1) index, O(n) search | O(1) end, O(n) front | O(n) | cache-friendly |
| deque | O(n) middle | O(1) ends | O(1) ends | no slicing |
| dict / set | O(1) avg | O(1) avg | O(1) avg | needs hashable keys |
| heap | O(1) min | O(log n) | O(log n) pop | not sorted overall |

## Typical interview transformations
- Two-sum: a dict from value to index gives O(n) instead of O(n²).
- Sliding window maximum: a deque of indices.
- Detecting duplicates: a set.
- Frequency of top-k: `Counter` plus `most_common` or a heap.
- Graph BFS/DFS: adjacency `defaultdict(list)`, visited `set`, `deque` frontier.

## Memory awareness
Containers hold references; each Python int or float is a separate object. A list of 10 million ints costs hundreds of MB compared with 80 MB in a NumPy `int64` array. Generators avoid holding whole sequences.

## Interview questions
- Which structure would you use for an LRU cache and why?
- How would you find duplicates in a list of a million records?
