# Concurrency: GIL, Threads, Processes and asyncio — Threads and synchronization

## threading basics
```python
t = threading.Thread(target=worker, args=(q,), daemon=True)
t.start(); t.join()
```
Daemon threads are killed abruptly when the main program exits, so they shouldn't hold resources that need cleanup. Threads share memory, which is convenient but requires synchronization.

## Synchronization primitives
- `Lock` (non-reentrant) and `RLock` (reentrant). Use `with lock:` so it's always released.
- `Condition` for wait/notify patterns (always wait in a loop or use `wait_for(predicate)`).
- `Semaphore` / `BoundedSemaphore` to limit concurrent access to a resource.
- `Event` for one-shot signals (a stop flag).
- `Barrier` to sync a fixed number of threads.

## queue.Queue
The thread-safe way to pass work: `Queue(maxsize=n)` gives backpressure, `put` and `get` block, and `task_done` / `join` track completion. Producer-consumer pipelines built on queues avoid most explicit locking. Use a sentinel (`None`) to tell workers to stop, or `Queue.shutdown()` (3.13).

## ThreadPoolExecutor
`concurrent.futures.ThreadPoolExecutor(max_workers=...)` manages a pool: `submit` returns a `Future`, `map` keeps order, and `as_completed` yields futures as they finish. Exceptions are re-raised on `future.result()`, and are lost silently if you never check. Use the executor as a context manager so it shuts down cleanly.

## Thread safety notes
Single operations on built-ins like `list.append` or `dict[k] = v` are atomic in CPython because of the GIL, but compound operations (check-then-set, `+=`) aren't. With the free-threaded build, built-in containers use internal locks to stay consistent, but your invariants still need locks. `threading.local()` gives per-thread data.

## When to use threads
Blocking I/O with libraries that aren't async (database drivers, `requests`, SDKs), moderate concurrency (tens to hundreds), and keeping GUIs responsive.

## Interview questions
- Fetch 100 URLs concurrently with the standard library.
- Why use a `Queue` instead of a shared list?
- How do exceptions in executor tasks surface?
