# Java Concurrency: Deadlock, livelock and starvation

## Deadlock
Threads wait forever for locks held by each other. All four Coffman conditions are needed: mutual exclusion, hold-and-wait, no preemption, and circular wait. Classic example: thread 1 locks account A then B, thread 2 locks B then A during transfers.

## Prevention
- Consistent global lock ordering (for example, by account ID) breaks circular wait.
- `tryLock(timeout)` with backoff breaks hold-and-wait.
- Keep critical sections small and don't call external code (callbacks, listeners) while holding locks.
- Prefer higher-level constructs (concurrent collections, message passing, immutable data) to multiple locks.
Database deadlocks follow the same logic: the database detects them and aborts one transaction, which should be retried.

## Diagnosis
`jstack <pid>` or `jcmd <pid> Thread.print` prints "Found one Java-level deadlock" with the threads and locks involved. `ThreadMXBean.findDeadlockedThreads()` detects them programmatically. Thread names from a custom `ThreadFactory` make dumps readable.

## Livelock
Threads keep reacting to each other and change state without making progress, such as two threads that each back off and retry at the same moment. Randomized backoff fixes it.

## Starvation
A thread never gets the resource because others always win: unfair locks under contention, low-priority threads, or a pool saturated by long tasks. Fair locks or separate pools help. A related issue is thread-pool deadlock: tasks in a bounded pool wait on other tasks submitted to the same pool, which can never run.

## Interview questions
- Write code that deadlocks, then fix it.
- How do you find a deadlock in production?
- What is the difference between deadlock and livelock?
