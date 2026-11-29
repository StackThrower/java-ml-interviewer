# Concurrency: GIL, Threads, Processes and asyncio — concurrent.futures

## One API for threads and processes
`ThreadPoolExecutor` and `ProcessPoolExecutor` share the `Executor` interface, so switching between them is often a one-line change.
```python
from concurrent.futures import ThreadPoolExecutor, as_completed
with ThreadPoolExecutor(max_workers=16) as ex:
    futures = {ex.submit(download, url): url for url in urls}
    for fut in as_completed(futures):
        url = futures[fut]
        try:
            data = fut.result()
        except Exception as e:
            log.warning("failed %s: %s", url, e)
```

## Key methods
- `submit(fn, *args)` returns a `Future`.
- `map(fn, *iterables, timeout=None, chunksize=1)` returns results in input order and raises the first exception when you reach that result; 3.14 added `buffersize` to limit how many tasks are queued ahead.
- `as_completed(futures, timeout)` yields futures as they complete.
- `wait(futures, return_when=FIRST_EXCEPTION)` returns done and pending sets.
- `Future.result(timeout)`, `exception()`, `cancel()` (works only if not started), `add_done_callback`.
- `shutdown(wait=True, cancel_futures=False)`; the context manager calls it for you.

## Default worker counts
`ThreadPoolExecutor` defaults to `min(32, os.cpu_count() + 4)`; `ProcessPoolExecutor` defaults to `os.cpu_count()` (3.13 respects `os.process_cpu_count()` for affinity). Tune thread counts to the I/O latency and to downstream limits like connection pools.

## Integration with asyncio
`loop.run_in_executor(executor, fn, *args)` turns executor work into an awaitable; `asyncio.wrap_future` converts a `concurrent.futures.Future`.

## Pitfalls
Exceptions stay inside futures until `result()` is called. Deadlocks happen when a task waits on another future in the same saturated pool. Submitting millions of tasks at once holds them all in memory; batch or bound submissions.

## Interview questions
- `map` vs `submit` plus `as_completed`?
- How do you handle per-task errors without stopping the whole batch?
