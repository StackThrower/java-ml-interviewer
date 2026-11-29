# Java Concurrency: Virtual threads (Project Loom)

## What they are
Virtual threads (final in Java 21, JEP 444) are `Thread` instances managed by the JVM rather than the OS. Many virtual threads are multiplexed onto a small pool of carrier threads (a `ForkJoinPool` with about one carrier per core). When a virtual thread blocks on I/O, a lock or `sleep`, the JVM unmounts it, saves its stack to the heap, and the carrier runs another virtual thread.

## Why they matter
The thread-per-request model becomes scalable again: you can have millions of concurrent tasks while writing simple blocking code, without reactive frameworks. They help throughput for I/O-bound workloads; they do not make CPU-bound code faster.

## Usage
```java
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
  urls.forEach(u -> exec.submit(() -> fetch(u)));
}
Thread.ofVirtual().start(task);
```
Don't pool virtual threads: they're cheap, so create one per task. Limit access to scarce resources (database connections, rate-limited APIs) with a `Semaphore` or the connection pool itself, not by limiting threads. In Spring Boot 3.2+, `spring.threads.virtual.enabled=true` switches request handling to virtual threads.

## Pitfalls
- **Pinning:** a virtual thread that blocks while it can't be unmounted holds its carrier. Before JDK 24, blocking inside `synchronized` caused pinning (fixed by JEP 491); native calls still pin. Diagnose with JFR events (`jdk.VirtualThreadPinned`).
- **ThreadLocal:** with millions of threads, heavy thread-local caches waste memory; scoped values are the intended replacement.
- **Hidden pools:** libraries with small fixed pools still become the bottleneck.

## Interview questions
- How do virtual threads differ from platform threads and from reactive programming?
- Why shouldn't you pool them?
- What is pinning?
