# Functions, Decorators and Generators: send, throw, close and generator-based coroutines

## Two-way communication
`gen.send(value)` resumes the generator and makes the paused `yield` expression evaluate to `value`. The first call must be `next(gen)` or `send(None)` to reach the first `yield` (priming).
```python
def running_average():
    total = count = 0
    avg = None
    while True:
        x = yield avg
        total += x; count += 1
        avg = total / count
```

## throw and close
`gen.throw(exc)` raises an exception at the paused `yield`, which the generator may handle. `gen.close()` raises `GeneratorExit` inside it; the generator must not yield again in response (that raises `RuntimeError`).

## History: from generators to async/await
Before Python 3.5, asyncio coroutines were generators using `yield from` (the `@asyncio.coroutine` decorator, removed in 3.11). PEP 492 introduced native coroutines with `async def` and `await`, a separate type that isn't iterable, which avoids confusing the two. Internally, `await` still uses the same suspension machinery as `yield from`.

## Async generators
`async def` functions with `yield` are async generators, consumed with `async for`. They're useful for streaming results from network calls (paginated APIs, database cursors, LLM token streams). `aclose()` and `contextlib.aclosing` handle cleanup.

## Practical relevance
Using `send` directly is rare in application code, but understanding it explains how `contextlib.contextmanager`, pytest fixtures with `yield`, and event loops work.

## Interview questions
- Why must you prime a generator before sending a value?
- How are native coroutines different from generator-based coroutines?
- What is an async generator good for?
