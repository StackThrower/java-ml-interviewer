# Java Concurrency: Java Memory Model, happens-before and volatile

## Why a memory model
CPUs and compilers reorder instructions and cache values in registers and per-core caches. Without synchronization, one thread may never see another's write, or see writes in a different order. The Java Memory Model (JSR-133) defines when a write is guaranteed to be visible: when there is a happens-before relationship between the write and the read.

## Happens-before edges
- Program order within a single thread.
- Unlocking a monitor happens-before every later lock of the same monitor.
- A write to a `volatile` field happens-before every later read of it.
- `Thread.start()` happens-before the actions of the started thread; a thread's actions happen-before another thread returns from `join()` on it.
- Completing a constructor's `final` field writes happens-before any thread sees the published reference (for safely constructed objects).
- `java.util.concurrent` classes document their own edges (putting into a `BlockingQueue` happens-before taking it out).
Happens-before is transitive, which is how a volatile flag can "publish" ordinary writes made before it.

## volatile
A `volatile` field gives visibility and prevents reordering around it, but not atomicity. `volatile int count; count++` is still a read-modify-write race. Good uses: stop flags, publishing an immutable object, and the instance field in double-checked locking.

## Data races and safe publication
Safe publication options: initialize in a static initializer, store in a `volatile` or `AtomicReference` field, store in a `final` field of a properly constructed object, or guard with a lock.

## What a strong answer includes
Visibility versus atomicity, specific happens-before rules, why `count++` on a volatile is broken, and safe publication.
