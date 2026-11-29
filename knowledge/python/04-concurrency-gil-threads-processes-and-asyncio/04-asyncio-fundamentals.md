# Concurrency: GIL, Threads, Processes and asyncio — asyncio fundamentals

## The model
asyncio runs many coroutines on one thread with an event loop. A coroutine runs until it reaches an `await` on something not ready (a socket read, a sleep), then yields control to the loop, which resumes another ready coroutine. It's cooperative multitasking: no preemption and no parallelism, but very cheap concurrency for I/O (thousands of connections in one process).

## Core syntax
```python
async def fetch(client, url):
    resp = await client.get(url)
    return resp.status_code

async def main():
    async with httpx.AsyncClient() as client:
        codes = await asyncio.gather(*(fetch(client, u) for u in urls))

asyncio.run(main())
```
Calling `fetch()` only creates a coroutine object; it runs when awaited or wrapped in a task. A coroutine that's never awaited triggers "coroutine was never awaited" warnings.

## Tasks
`asyncio.create_task(coro)` schedules a coroutine to run concurrently and returns a `Task`. Keep a reference to tasks (the loop holds only weak references, so un-referenced tasks can be garbage collected mid-flight). `await task` gets its result or exception; `task.cancel()` raises `CancelledError` inside it.

## Awaitables
Coroutines, Tasks and Futures. Low-level `Future`s bridge callback-style code. `asyncio.to_thread(func, *args)` runs blocking functions in a thread pool and returns an awaitable.

## Event loop rules
Never block the loop: `time.sleep`, `requests.get`, heavy CPU work or synchronous DB drivers inside a coroutine freeze every other task. Use async libraries (`httpx`, `aiohttp`, `asyncpg`), `to_thread`, or a process pool via `loop.run_in_executor`. Debug mode (`PYTHONASYNCIODEBUG=1`) warns about slow callbacks.

## Interview questions
- How can a single thread handle thousands of connections?
- What happens if you call `time.sleep(5)` inside a coroutine?
- Coroutine vs task?
