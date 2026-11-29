# Java Collections: Queues, Deques and PriorityQueue

## Queue API
`Queue` offers two method families: `add`/`remove`/`element` throw on failure, while `offer`/`poll`/`peek` return `false` or `null`. Prefer the latter for bounded or possibly empty queues.

## ArrayDeque
A resizable circular array. It is the recommended stack (`push`/`pop`) and queue (`offerLast`/`pollFirst`): faster than `Stack` (synchronized, extends `Vector`) and `LinkedList` (node allocation). It doesn't allow null elements.

## PriorityQueue
A binary min-heap stored in an array. `offer` and `poll` are O(log n), `peek` is O(1), and `remove(Object)` is O(n). Iteration order is not sorted; only polling returns elements in priority order. Use a comparator for a max-heap: `new PriorityQueue<>(Comparator.reverseOrder())`. Classic uses: top-K problems (keep a min-heap of size K), Dijkstra, merging K sorted lists, scheduling.

## Blocking queues
In `java.util.concurrent`: `ArrayBlockingQueue` (bounded, one lock), `LinkedBlockingQueue` (optionally bounded, separate put and take locks), `PriorityBlockingQueue`, `DelayQueue` (elements available after a delay), `SynchronousQueue` (no capacity; a hand-off used by cached thread pools) and `LinkedTransferQueue`. `put` and `take` block, enabling producer-consumer designs without manual `wait`/`notify`.

## Interview questions
- How would you find the 10 largest numbers in a stream of a billion values?
- Why is a bounded queue important in a thread pool?
- What is the difference between `poll` and `remove`?

## What a strong answer includes
`ArrayDeque` as the default, heap complexity, the unsorted iteration caveat, and when blocking queues apply.
