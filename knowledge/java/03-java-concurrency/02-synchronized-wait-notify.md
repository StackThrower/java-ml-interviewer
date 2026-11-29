# Java Concurrency: synchronized, intrinsic locks and wait/notify

## synchronized
Every object has an intrinsic lock (monitor). A `synchronized` method locks `this` (or the `Class` object for static methods); a `synchronized (obj)` block locks `obj`. It provides mutual exclusion and visibility (unlock happens-before the next lock). Locks are reentrant: a thread holding the lock can enter other synchronized code on the same object. The lock is released automatically even if an exception is thrown.

## Lock choice
Lock on a private final object (`private final Object lock = new Object();`) instead of `this`, so outside code can't interfere. Never lock on boxed values or string literals, which may be shared JVM-wide. Keep critical sections short and don't call unknown code (callbacks) while holding a lock.

## wait, notify and notifyAll
They must be called while holding the object's monitor, otherwise `IllegalMonitorStateException`. `wait()` releases the lock and suspends until notified. Always wait in a loop because of spurious wakeups and changed conditions:
```java
synchronized (lock) { while (!ready) lock.wait(); }
```
Prefer `notifyAll` unless all waiters are interchangeable. In modern code, `BlockingQueue`, `CountDownLatch` or `Condition` usually replace raw `wait`/`notify`.

## JVM implementation
Monitors start lightweight (thin locks via CAS on the object header) and inflate to heavyweight OS-backed monitors under contention. Biased locking was deprecated and removed (JDK 15–18). Since JDK 24 (JEP 491), virtual threads no longer pin their carrier when blocking inside `synchronized`.

## Interview questions
- Why must `wait` be called in a loop?
- Difference between `sleep` and `wait`? (`sleep` keeps the lock.)
- What does `synchronized` guarantee besides mutual exclusion?
