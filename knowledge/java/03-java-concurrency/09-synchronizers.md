# Java Concurrency: CountDownLatch, CyclicBarrier, Semaphore and Phaser

## CountDownLatch
A one-shot gate. Initialized with a count; workers call `countDown()`, and waiting threads block in `await()` until the count reaches zero. It can't be reset. Uses: wait for N services to start, or have a test fire N threads at the same moment (a start latch plus a done latch).

## CyclicBarrier
N threads wait for each other at a barrier point with `await()`; when the last arrives, an optional barrier action runs and all proceed. It is reusable across rounds (iterative simulations, parallel phases). If one thread is interrupted or times out, the barrier breaks and the others get `BrokenBarrierException`.

## Semaphore
Holds a number of permits. `acquire()` blocks until a permit is available and `release()` returns one. It limits concurrent access to a resource (for example, at most 10 concurrent calls to a rate-limited API, which pairs well with virtual threads). Release in `finally`. A semaphore isn't owned by a thread, so any thread can release (unlike a lock).

## Phaser
A flexible, reusable barrier where the number of parties can change dynamically (`register`, `arriveAndDeregister`), with numbered phases. It generalizes latch and barrier behavior.

## Exchanger and others
`Exchanger` swaps objects between two threads at a rendezvous point. `CompletableFuture.allOf` and structured concurrency often replace latches in modern code.

## Interview questions
- Latch vs barrier?
- How would you limit concurrent database calls to 20 when using virtual threads?
- How do you make N threads start at exactly the same time in a test?
