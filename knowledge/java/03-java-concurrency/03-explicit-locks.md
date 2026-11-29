# Java Concurrency: ReentrantLock, ReadWriteLock and StampedLock

## ReentrantLock
Same semantics as `synchronized` (mutual exclusion, reentrancy, visibility) plus extras: `tryLock()` and `tryLock(timeout)` to avoid deadlocks, `lockInterruptibly()`, an optional fairness policy, multiple `Condition` objects per lock, and introspection (`isLocked`, `getQueueLength`). It must always be released in `finally`:
```java
lock.lock();
try { /* critical section */ } finally { lock.unlock(); }
```
Fair locks prevent starvation but have much lower throughput.

## Conditions
`Condition` replaces `wait`/`notify` and allows several wait sets on one lock, such as `notFull` and `notEmpty` in a bounded buffer. `await` must also be called in a loop.

## ReentrantReadWriteLock
Multiple readers or one writer. It helps when reads dominate and the critical section is long enough to outweigh overhead. A write lock can be downgraded to a read lock (acquire read, then release write), but a read lock cannot be upgraded, since two readers trying to upgrade would deadlock.

## StampedLock (Java 8)
Offers write, read and optimistic read modes. An optimistic read takes no lock: read the fields, then call `validate(stamp)`; if a write happened, retry with a real read lock. Very fast for read-mostly data. It's not reentrant and doesn't support conditions, so it's easy to misuse.

## When to use what
Default to `synchronized` (simpler, can't forget to unlock). Use `ReentrantLock` when you need timeouts, interruptibility or several conditions. Use read-write or stamped locks only after measuring.

## Interview questions
- Why can't you upgrade a read lock to a write lock?
- What's the cost of a fair lock?
