# Modern Java and Streams: Stream pitfalls, mapMulti and Gatherers

## Common pitfalls
- Reusing a consumed stream (`IllegalStateException`).
- Side effects in `map` or `filter`, or adding to an external list from `forEach` instead of collecting.
- `toMap` duplicate keys or null values.
- Forgetting to close streams backed by I/O: `Files.lines` and `Files.walk` hold file handles, so use try-with-resources.
- `sorted()` or `distinct()` on huge or infinite streams.
- Boxing in hot paths: use `IntStream` and `mapToInt`.
- `flatMap` over Optional lists without `Optional::stream`.
- Expecting `peek` to always run (it may be skipped).
- Overlong pipelines that are harder to debug than a loop.

## Debugging
Break long pipelines into named intermediate steps or methods, use IDE stream debuggers (IntelliJ's Stream Trace), and test pure functions separately.

## mapMulti (Java 16)
An imperative alternative to `flatMap` that avoids creating a stream per element: `stream.<String>mapMulti((order, sink) -> order.lines().forEach(l -> sink.accept(l.sku())))`. Useful when each element produces zero or few outputs.

## takeWhile, dropWhile, iterate (Java 9)
`takeWhile(pred)` stops at the first non-matching element of an ordered stream; `dropWhile` skips the leading matching ones. `Stream.iterate(seed, hasNext, next)` is a for-loop as a stream.

## Stream Gatherers (Java 24, JEP 485)
`Stream.gather(Gatherer)` adds custom intermediate operations, the intermediate-operation counterpart of `Collector`. Built-ins in `Gatherers`: `windowFixed(n)` (batches), `windowSliding(n)` (moving windows), `fold`, `scan` (running totals), and `mapConcurrent(maxConcurrency, fn)`, which runs a function concurrently on virtual threads while preserving order. Previously these needed custom spliterators or collecting everything first.

## Interview questions
- How would you split a stream into batches of 100? (`Gatherers.windowFixed(100)`, or partitioning a list by index before Java 24.)
- Why does `Files.lines` need try-with-resources?
