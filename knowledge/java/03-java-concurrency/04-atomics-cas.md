# Java Concurrency: Atomic variables, CAS and LongAdder

## Compare-and-swap
CAS atomically sets a variable to a new value only if it still holds the expected value, using a CPU instruction (`cmpxchg` on x86). Lock-free algorithms retry in a loop until the CAS succeeds. There's no blocking or context switching, but under heavy contention many retries waste CPU.

## Atomic classes
`AtomicInteger`, `AtomicLong`, `AtomicBoolean` and `AtomicReference` offer `get`, `set`, `incrementAndGet`, `compareAndSet`, `updateAndGet(fn)` and `accumulateAndGet`. Update functions may run several times under contention, so they must be side-effect free. `VarHandle` (Java 9) exposes CAS and memory-ordering modes (plain, opaque, acquire/release, volatile) on ordinary fields and array elements, and replaced most `sun.misc.Unsafe` usage.

## The ABA problem
A CAS can succeed when a value changed from A to B and back to A, which breaks some lock-free structures (stacks with node reuse). `AtomicStampedReference` pairs the reference with a version stamp. In Java, garbage collection makes ABA much rarer than in C, because nodes aren't reused while referenced.

## LongAdder
Under high contention a single `AtomicLong` becomes a hot spot: every core fights over one cache line. `LongAdder` spreads updates over several cells and sums them in `sum()`. Writes are much faster; reads are slower and not an atomic snapshot. Ideal for counters and metrics. `LongAccumulator` generalizes it to any associative function (such as max).

## False sharing
Independent variables in the same 64-byte cache line slow each other down when different cores update them. `LongAdder` cells are padded (`@Contended`) to avoid it.

## Interview questions
- Implement a thread-safe counter three ways and compare them.
- What is ABA and how do you prevent it?
- When is `LongAdder` better than `AtomicLong`?
