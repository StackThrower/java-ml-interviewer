# Concurrency: GIL, Threads, Processes and asyncio — Cancellation and common asyncio pitfalls

## How cancellation works
`task.cancel()` schedules a `CancelledError` to be raised at the task's current `await`. Timeouts and TaskGroups cancel tasks the same way. `CancelledError` inherits from `BaseException` (since 3.8), so `except Exception` doesn't catch it, which is intentional.

## Handling cancellation correctly
- Clean up in `finally` or `async with` blocks; they run during cancellation.
- If you catch `CancelledError` to clean up, re-raise it. Swallowing it breaks timeouts and TaskGroups.
- `asyncio.shield(aw)` protects an inner operation from outer cancellation (for example, finishing a database commit), but the awaiting code still gets cancelled.
- Cleanup code that awaits can itself be interrupted by a second cancellation.

## Common pitfalls
1. **Blocking calls** in coroutines (`requests`, `time.sleep`, CPU-heavy loops) stall the whole loop.
2. **Forgetting `await`**: the coroutine never runs, and a coroutine object is used as a value (`if is_valid(x):` is always truthy).
3. **Fire-and-forget tasks** without a stored reference may be garbage collected; unobserved exceptions are only logged at GC time ("Task exception was never retrieved").
4. **Creating a client per request** (`aiohttp.ClientSession`, `httpx.AsyncClient`) instead of reusing one, which loses connection pooling.
5. **Mixing event loops**: calling `asyncio.run` inside an already running loop (as in Jupyter) fails; await directly instead.
6. **Unbounded concurrency**: launching thousands of tasks without a semaphore.
7. **Shared state across awaits**: no data race on bytecodes, but state can change between `await` points; use `asyncio.Lock` when an invariant spans an await.

## Sync and async boundaries
From sync code, call `asyncio.run()` once at the top. From async code, call blocking code with `await asyncio.to_thread(...)`. Don't sprinkle `asyncio.run` in library code.

## Interview questions
- Why is catching `CancelledError` without re-raising a bug?
- What does `asyncio.shield` do and not do?
- How would you find what's blocking an event loop?
