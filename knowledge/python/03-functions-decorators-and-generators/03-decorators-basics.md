# Functions, Decorators and Generators: Decorators

## What a decorator is
A callable that takes a function and returns a replacement. `@decorator` above `def f` is syntax for `f = decorator(f)`, applied at definition time. Stacked decorators apply bottom-up: the one closest to `def` wraps first.

## Basic pattern
```python
import functools, time

def timed(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            print(f"{func.__name__} took {time.perf_counter() - start:.3f}s")
    return wrapper
```
`functools.wraps` copies `__name__`, `__doc__`, `__module__`, `__qualname__` and `__wrapped__` so introspection, debuggers, documentation tools and `inspect.signature` still work. Forgetting it is a classic mistake.

## Decorators with arguments
Add one more level: a factory that returns the decorator.
```python
def retry(times=3, exceptions=(Exception,)):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try: return func(*args, **kwargs)
                except exceptions:
                    if attempt == times - 1: raise
        return wrapper
    return decorator
```

## Common uses
Logging, timing, retries, caching (`functools.cache`), authorization checks (web frameworks), registration (`@app.get("/")` adds the function to a routing table and returns it unchanged), input validation, and rate limiting.

## Async functions
Decorating a coroutine function requires an `async def wrapper` that `await`s the call; a sync wrapper would return the coroutine without awaiting it. Check with `inspect.iscoroutinefunction`.

## Interview questions
- Write a decorator that logs arguments and return values.
- Why use `functools.wraps`?
- How do you write a decorator that takes parameters?
