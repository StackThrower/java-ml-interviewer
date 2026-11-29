# Concurrency: GIL, Threads, Processes and asyncio — asyncio concurrency patterns

## gather
`await asyncio.gather(*coros)` runs awaitables concurrently and returns results in input order. By default, the first exception propagates to the caller but the other tasks keep running; `return_exceptions=True` returns exceptions as values instead.

## TaskGroup (3.11)
```python
async with asyncio.TaskGroup() as tg:
    t1 = tg.create_task(fetch_user(id))
    t2 = tg.create_task(fetch_orders(id))
user, orders = t1.result(), t2.result()
```
Structured concurrency: if any task fails, the others are cancelled, and errors are raised together as an `ExceptionGroup` (handled with `except*`). The block doesn't exit until all tasks are done, so no task leaks. Prefer it to `gather` in new code.

## Timeouts
`async with asyncio.timeout(5):` (3.11) or `asyncio.wait_for(coro, 5)` cancel the work on timeout and raise `TimeoutError`. Always set timeouts on network calls.

## Limiting concurrency
Use `asyncio.Semaphore(10)` around the work (`async with sem:`) to cap simultaneous requests and respect rate limits; launching 10,000 requests at once overwhelms servers and exhausts sockets. Alternatively, run a fixed number of worker tasks consuming an `asyncio.Queue`.

## as_completed and wait
`asyncio.as_completed(aws)` yields results as they finish (3.13 made it an async iterator returning the original tasks). `asyncio.wait(tasks, return_when=FIRST_COMPLETED)` gives finer control, such as racing replicas and cancelling the losers.

## Producer-consumer
`asyncio.Queue(maxsize=n)` with `await q.put()` and `await q.get()`, `q.task_done()` and `await q.join()`, gives backpressure between stages. Queues aren't thread-safe; use `loop.call_soon_threadsafe` or `asyncio.run_coroutine_threadsafe` to interact from other threads.

## Interview questions
- `gather` vs `TaskGroup`: how do they handle failures?
- How would you make 1000 API calls with at most 20 in flight?
- How do you add a timeout to an async call?
