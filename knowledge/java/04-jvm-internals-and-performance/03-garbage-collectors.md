# JVM Internals and Performance: Choosing a garbage collector (G1, ZGC, Shenandoah, Parallel)

## Serial and Parallel
Serial GC uses one thread and suits small heaps and single-core containers (the JVM picks it automatically when it detects under 2 CPUs or under ~1.8 GB of memory). Parallel GC uses many threads with stop-the-world pauses and maximizes throughput, which is good for batch jobs where pauses don't matter.

## G1 (default since Java 9)
Divides the heap into equal regions (1–32 MB), each acting as eden, survivor, old or humongous (for objects at least half a region in size). It marks concurrently and collects the regions with the most garbage first ("garbage first"), trying to meet the pause target `-XX:MaxGCPauseMillis` (default 200 ms) during mixed collections. Humongous allocations and evacuation failures (to-space exhausted) are common tuning topics.

## ZGC
A concurrent, region-based collector using colored pointers and load barriers, so it can relocate objects while the application runs. Pauses are typically under a millisecond and don't grow with heap size (heaps up to 16 TB). Generational ZGC (JEP 439) became the default ZGC mode in JDK 23 and the non-generational mode was removed in JDK 24. Enable with `-XX:+UseZGC`. The trade-off is some throughput and CPU overhead.

## Shenandoah
Red Hat's concurrent compacting collector with similar low-pause goals, using forwarding pointers and barriers.

## Choosing
Default to G1. Move to ZGC or Shenandoah for latency-sensitive services with large heaps or strict tail-latency SLAs. Use Parallel for throughput-only batch processing. Epsilon (`-XX:+UseEpsilonGC`) never collects, for benchmarks and very short-lived processes.

## Interview questions
- What makes ZGC pauses independent of heap size?
- What is a humongous object in G1?
- Which GC would you pick for a 64 GB trading service, and why?
