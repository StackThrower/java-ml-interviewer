# JVM Internals and Performance: Profiling and diagnostic tools

## jcmd, the Swiss army knife
`jcmd <pid> help` lists commands: `Thread.print` (thread dump), `GC.heap_info`, `GC.class_histogram`, `GC.heap_dump`, `VM.flags`, `VM.system_properties`, `VM.native_memory`, and `JFR.start` / `JFR.dump`. Older tools: `jstack` (thread dumps), `jmap` (heap), `jstat -gcutil <pid> 1s` (live GC statistics), `jinfo`.

## Java Flight Recorder (JFR)
A low-overhead (around 1–2%) event recorder built into the JVM, safe for production. It records CPU samples, allocations, GC, locks and contention, I/O, exceptions, thread states and virtual-thread pinning. Start with `-XX:StartFlightRecording=duration=60s,filename=rec.jfr` or via `jcmd`. Analyze in JDK Mission Control (JMC) or IntelliJ. JFR event streaming allows continuous monitoring.

## async-profiler
A sampling profiler that avoids safepoint bias (classic profilers only sample at safepoints, which skews results). It profiles CPU, allocations, locks and wall-clock time, including native and kernel frames, and outputs flame graphs. Read a flame graph from bottom (entry) to top; width is time spent, so look for wide plateaus.

## Thread dumps
Take three dumps a few seconds apart. Threads stuck in the same frame point to hot loops, lock contention (`BLOCKED`, "waiting to lock"), or slow I/O. Tools like fastThread summarize them.

## GC logs
`-Xlog:gc*:file=gc.log:time,uptime,level,tags` (unified logging, Java 9+). Analyze pause times, allocation rate, promotion rate and heap after GC with GCViewer or GCEasy.

## Production approach
Start with metrics (Micrometer, Prometheus: heap, GC pauses, threads, CPU), then JFR for details, then targeted heap or thread dumps. Always form a hypothesis first.

## Interview questions
- The service's CPU is at 100%. What do you do?
- What is safepoint bias?
