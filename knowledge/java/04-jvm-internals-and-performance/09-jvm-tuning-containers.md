# JVM Internals and Performance: JVM tuning and running in containers

## Container awareness
Since JDK 10 (and 8u191), the JVM reads cgroup limits for CPU and memory (`-XX:+UseContainerSupport`, on by default). Without explicit `-Xmx`, the default max heap is 25% of the container memory, which is usually too small for a dedicated service. Prefer `-XX:MaxRAMPercentage=70` (or 75) to adapt to the container limit while leaving room for metaspace, thread stacks, code cache, direct buffers and GC structures. Setting the heap equal to the container limit leads to OOM kills by the kernel (exit code 137).

## CPU
`availableProcessors()` follows CPU limits (quotas). With 1 CPU the JVM selects Serial GC and small pools for GC threads, ForkJoin and frameworks. Very low CPU limits also slow JIT compilation and startup. `-XX:ActiveProcessorCount` overrides detection.

## Common flags
- `-Xms` = `-Xmx` to avoid heap resizing in long-running services (and with `-XX:+AlwaysPreTouch` to commit memory up front).
- `-XX:+UseG1GC` / `-XX:+UseZGC`, `-XX:MaxGCPauseMillis`.
- `-XX:+HeapDumpOnOutOfMemoryError`, `-XX:+ExitOnOutOfMemoryError` (let the orchestrator restart the pod).
- `-Xlog:gc*` for GC logs; `-XX:NativeMemoryTracking=summary` to investigate RSS.

## Tuning approach
Set clear goals (latency SLO, throughput, memory budget), measure with production-like load, change one variable at a time, and prefer reducing allocation in code over flag tweaking. Most services need only heap sizing and a GC choice.

## Startup
For serverless or autoscaling, reduce startup with Class Data Sharing (AppCDS), the JDK 24+ AOT cache, Spring AOT, GraalVM native image, or CRaC.

## Interview questions
- Your pod is OOM-killed but the heap looks fine. Why?
- What would you set for a 2 GB container?
