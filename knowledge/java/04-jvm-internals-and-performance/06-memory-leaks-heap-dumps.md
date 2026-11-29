# JVM Internals and Performance: Diagnosing memory leaks with heap dumps

## Symptoms
The old generation's usage after each full or mixed GC (the "floor") keeps rising; GC frequency increases; eventually `OutOfMemoryError`. A leak in Java means objects are still reachable but no longer needed.

## Common causes
- Static collections or caches without eviction or size limits.
- Listeners or callbacks registered and never removed.
- `ThreadLocal` values in pooled threads that aren't `remove()`d.
- Unclosed resources (streams, connections, result sets), though these usually exhaust handles before memory.
- Inner classes and lambdas capturing a large outer object.
- Mutable keys in hash maps (entries become unreachable via lookup but are still referenced).
- Classloader leaks on redeploy.
- Huge session state or unbounded queues in front of slow consumers.

## Capturing a heap dump
`jcmd <pid> GC.heap_dump /tmp/heap.hprof` (or `jmap -dump:live,format=b,file=...`). In production, add `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=...` so you get a dump at the crash. Dumps pause the JVM and are as large as the live heap, and they contain sensitive data.

## Analysis
Use Eclipse MAT, VisualVM, or IntelliJ's profiler. Look at the dominator tree (which objects retain the most memory), retained size versus shallow size, and the "path to GC roots" excluding weak references, which shows exactly who holds the leak. MAT's Leak Suspects report is a good start. Compare two dumps taken minutes apart to see what grows. `jcmd <pid> GC.class_histogram` is a lightweight first look.

## Interview questions
- How can Java leak memory with a garbage collector?
- Walk me through investigating an OOM in production.
- What's the difference between shallow and retained size?
