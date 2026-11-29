# Java Concurrency: CompletableFuture

## Purpose
`CompletableFuture<T>` represents an async result that can be composed without blocking. It implements both `Future` and `CompletionStage`.

## Creating
`supplyAsync(supplier, executor)` and `runAsync(runnable, executor)`. Without an executor, tasks run on `ForkJoinPool.commonPool()`, which is sized for CPU work and shared by parallel streams, so blocking I/O there starves everything else. Always pass a dedicated executor for I/O. `completedFuture(v)` and `failedFuture(e)` create finished instances.

## Composing
- `thenApply(fn)`: transform the result (map).
- `thenCompose(fn)`: chain another async call that returns a future (flatMap); using `thenApply` here gives a nested `CompletableFuture<CompletableFuture<T>>`.
- `thenCombine(other, fn)`: join two independent futures.
- `allOf(...)`: wait for all (returns `Void`; collect results with `join()` afterwards). `anyOf(...)`: first to complete.
- `thenAccept` / `thenRun`: side effects.
Non-`Async` variants run in whichever thread completes the previous stage (or the caller if it's already done); `*Async` variants run on the given executor.

## Errors and timeouts
`exceptionally(fn)` recovers, `handle((v, ex) -> ...)` sees both outcomes, and `whenComplete` observes without changing the result. Exceptions arrive wrapped in `CompletionException`. Java 9 added `orTimeout` and `completeOnTimeout`. `join()` throws unchecked exceptions; `get()` throws checked ones.

## Cancellation
`cancel(true)` completes the future exceptionally but does not interrupt the running task, a common surprise.

## Interview questions
- Call three services in parallel and combine the results with a timeout and fallback.
- `thenApply` vs `thenCompose`?
- Why is the common pool a bad place for blocking calls?
