# Java Concurrency: Executors and ThreadPoolExecutor

## Why pools
Creating platform threads is expensive (an OS thread with a ~1 MB default stack). Pools reuse threads, bound concurrency and separate task submission from execution.

## ThreadPoolExecutor parameters
`corePoolSize`, `maximumPoolSize`, `keepAliveTime`, a `BlockingQueue` work queue, a `ThreadFactory` (name your threads), and a `RejectedExecutionHandler`. Order of decisions: below core size, start a new thread; otherwise queue the task; if the queue is full and below max, start another thread; otherwise reject. Consequence: with an unbounded queue, the pool never grows beyond core size.

## Executors factory pitfalls
`newFixedThreadPool` and `newSingleThreadExecutor` use an unbounded `LinkedBlockingQueue`, so a backlog can grow until `OutOfMemoryError`. `newCachedThreadPool` uses a `SynchronousQueue` with unbounded max threads, so a burst can create thousands of threads. In production, construct `ThreadPoolExecutor` with a bounded queue and an explicit rejection policy: `AbortPolicy` (throws), `CallerRunsPolicy` (backpressure: the submitter runs the task), `DiscardPolicy` or `DiscardOldestPolicy`.

## Sizing
CPU-bound work: about the number of cores (`Runtime.getRuntime().availableProcessors()`). I/O-bound: `cores * (1 + wait time / compute time)`, or use virtual threads instead. Measure rather than guess.

## Errors and shutdown
An exception in `submit()` tasks is captured in the `Future` and only seen via `get()`; with `execute()` it goes to the thread's uncaught exception handler. Shut down with `shutdown()` then `awaitTermination`, falling back to `shutdownNow()` (interrupts workers). `ExecutorService` is `AutoCloseable` since Java 19.

## Other executors
`ScheduledThreadPoolExecutor` for delays and periodic tasks, `ForkJoinPool` with work stealing for divide-and-conquer and parallel streams.
