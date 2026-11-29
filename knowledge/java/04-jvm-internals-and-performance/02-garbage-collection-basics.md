# JVM Internals and Performance: Garbage collection fundamentals

## Reachability
The GC frees objects that aren't reachable from GC roots: local variables in active frames, static fields, JNI references, active threads and monitors. Cycles are not a problem in Java, because reachability tracing ignores reference counts.

## Generational hypothesis
Most objects die young. New objects are allocated in eden via fast thread-local allocation buffers (TLABs, essentially pointer bumps). A minor (young) GC copies live objects into a survivor space; objects surviving enough collections (the tenuring threshold) are promoted to the old generation. Copying collection costs time proportional to live objects, not garbage, so young GCs of mostly dead objects are cheap.

## Phases and algorithms
Mark (trace live objects), then sweep (free dead space), compact (move objects to remove fragmentation) or copy (evacuate live objects to a new region). Stop-the-world pauses stop all application threads; concurrent collectors do most marking and even relocation while the application runs, using barriers to track changes.

## Card tables and remembered sets
To collect the young generation without scanning the whole old generation, collectors track old-to-young references via card tables (Parallel) or per-region remembered sets (G1). Write barriers keep them updated.

## Key metrics
Throughput (percentage of time not in GC), latency (pause durations, tail percentiles), and footprint (memory used). Collectors trade these off; you can usually optimize two out of three.

## Interview questions
- How does the JVM handle circular references?
- Why are short-lived objects cheap?
- What is a TLAB?
- What is a stop-the-world pause and why does it happen?
