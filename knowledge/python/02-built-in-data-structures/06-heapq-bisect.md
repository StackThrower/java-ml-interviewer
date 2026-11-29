# Built-in Data Structures: heapq and bisect

## heapq
Functions that treat a plain list as a binary min-heap: `heappush` and `heappop` are O(log n), `heap[0]` peeks at the minimum in O(1), `heapify(list)` builds a heap in O(n). `heapq.nlargest(k, it, key=...)` and `nsmallest` are efficient for small k. `heapq.merge(*sorted_iterables)` lazily merges sorted inputs, useful for external sorting and merging K sorted lists.

## Max-heaps and complex items
There's no max-heap API for general use (3.14 added public `heapq.heappush_max` and friends); the classic trick is pushing negated keys. Push tuples to order by priority: `(priority, counter, item)`. The counter (from `itertools.count()`) breaks ties so Python never compares items that don't support `<`, and keeps insertion order stable.

## Typical heap problems
Top-K elements (keep a min-heap of size k: O(n log k)), running median (two heaps), Dijkstra's shortest path, scheduling by deadline, merging K sorted lists. For thread-safe priority queues use `queue.PriorityQueue`; for asyncio, `asyncio.PriorityQueue`.

## bisect
Binary search on sorted lists: `bisect_left(a, x)` returns the leftmost insertion point, `bisect_right` the rightmost; `insort` inserts keeping order (the search is O(log n) but insertion is O(n) because elements shift). Since 3.10, `key=` is supported. Uses: grade or bucket lookup (`breakpoints = [60, 70, 80, 90]`), finding ranges in sorted timestamps, counting elements within bounds (`bisect_right(a, hi) - bisect_left(a, lo)`).

## Sorted containers
For many inserts and deletes with ordered access, the third-party `sortedcontainers` library (`SortedList`, `SortedDict`) is the de facto choice, since Python has no built-in balanced tree.

## Interview questions
- Find the k largest numbers in a stream of a million items.
- Why add a counter to heap entries?
- What's the complexity of `insort`?
