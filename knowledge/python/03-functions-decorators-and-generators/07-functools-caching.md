# Functions, Decorators and Generators: Memoization with functools.cache and lru_cache

## lru_cache and cache
`@functools.lru_cache(maxsize=128)` memoizes a function's results keyed by its arguments and evicts the least recently used entries. `@functools.cache` (3.9) is an unbounded version (`maxsize=None`), slightly faster. `cache_info()` reports hits and misses; `cache_clear()` resets it.

## Requirements and pitfalls
- Arguments must be hashable (no lists or dicts).
- `f(1, 2)` and `f(a=1, b=2)` are cached as different keys.
- Only cache pure functions; caching functions with side effects or time-dependent results returns stale data.
- Cached values are shared objects: mutating a returned list mutates the cache.
- Unbounded caches can grow without limit in long-running services.
- On instance methods, `self` is part of the key and the cache holds a strong reference to every instance, so instances are never freed. Use `cached_property` for per-instance values, or a cache stored on the instance.
- `typed=True` treats `1` and `1.0` as different keys.

## Classic use
```python
@functools.cache
def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)
```
This turns exponential recursion into linear time (dynamic programming top-down). Deep recursion can still hit the recursion limit (`sys.getrecursionlimit()`, default 1000), so a bottom-up loop is safer for large n.

## Thread safety
`lru_cache` is thread-safe in that its internal state won't be corrupted, but two threads may compute the same missing value concurrently.

## Beyond in-process caches
For TTLs, use `cachetools` (`TTLCache`); for caching across processes or hosts, use Redis. Async functions need async-aware caches (the result is a coroutine that can be awaited only once).

## Interview questions
- What's wrong with `@lru_cache` on a method?
- When is caching a function unsafe?
- Memoize a recursive function and explain the complexity change.
