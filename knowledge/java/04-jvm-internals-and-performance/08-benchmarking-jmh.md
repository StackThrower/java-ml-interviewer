# JVM Internals and Performance: Microbenchmarking with JMH

## Why naive benchmarks lie
A loop timed with `System.currentTimeMillis()` measures interpreter and JIT warm-up, may be optimized away entirely (dead code elimination when the result isn't used), can benefit from constant folding, and is affected by GC, OSR, CPU frequency scaling and other processes. Results are often wrong by orders of magnitude.

## JMH
The Java Microbenchmark Harness (by the OpenJDK team) handles warm-up iterations, measurement iterations, forks (fresh JVMs so profiles don't leak between benchmarks), and statistics with error margins.
```java
@State(Scope.Benchmark)
@Warmup(iterations = 5) @Measurement(iterations = 5) @Fork(2)
public class ConcatBench {
  @Param({"10", "1000"}) int n;
  @Benchmark public String builder() { var sb = new StringBuilder(); for (int i = 0; i < n; i++) sb.append(i); return sb.toString(); }
}
```
Return values from benchmark methods or pass them to a `Blackhole` to prevent dead code elimination. Avoid constant inputs (use `@State` fields). Modes: throughput, average time, sample time, single-shot (cold start).

## Profilers in JMH
`-prof gc` shows allocation rate per operation, `-prof perfasm` shows hot assembly, and `-prof async` integrates async-profiler. Use them to explain results, not just report them.

## Macro over micro
Microbenchmarks answer narrow questions. For real services, load-test with realistic traffic (Gatling, k6, wrk) and look at percentiles (p50, p99, p999), not averages. Watch for coordinated omission, where load generators wait for slow responses and hide latency.

## Interview questions
- Why can't you benchmark with a simple loop and timestamps?
- What does `Blackhole` do?
- Why are forks important?
