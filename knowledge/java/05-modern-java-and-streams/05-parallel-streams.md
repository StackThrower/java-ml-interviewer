# Modern Java and Streams: Parallel streams

## How they work
`parallelStream()` or `.parallel()` splits the source with its `Spliterator`, processes chunks on `ForkJoinPool.commonPool()` (with `availableProcessors() - 1` worker threads plus the caller), and combines partial results. The entire pipeline is either parallel or sequential; the last `parallel()` / `sequential()` call wins.

## When it helps
Large data sets (tens of thousands of elements or more), CPU-heavy per-element work, sources that split well (`ArrayList`, arrays, `IntStream.range`; badly: `LinkedList`, `Stream.iterate`, I/O-based sources), and cheap, associative combine steps. The NQ model: number of elements times cost per element should be large.

## When it hurts
Small collections (thread coordination costs more than the work), blocking I/O (it starves the shared common pool used by the whole JVM, including `CompletableFuture` defaults), ordered operations like `limit`, `findFirst` and `sorted` that require coordination (use `unordered()` or `findAny` when order doesn't matter), and boxing-heavy pipelines.

## Correctness
Lambdas must be stateless and non-interfering. Writing into a shared `ArrayList` from `forEach` is a data race. Use collectors, which are designed for parallel combination. `reduce(identity, accumulator, combiner)` requires an associative accumulator and a true identity (for example, 0 for sum); `reduce(1, (a, b) -> a + b)` gives wrong results in parallel. `forEach` doesn't respect encounter order; `forEachOrdered` does, at a cost.

## Custom pool
Running the stream inside `customForkJoinPool.submit(() -> list.parallelStream()...)` makes it use that pool, a commonly used but implementation-dependent trick.

## Interview questions
- When would you use a parallel stream in a web service? (Rarely; requests already run concurrently.)
- Why is the identity value important in `reduce`?
