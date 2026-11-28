# Python Developer interview notes

## Core Python and the Data Model

### Everything is an object; names are references
Variables are names bound to objects, and assignment never copies. `is` compares identity, `==` calls `__eq__`. Mutable default arguments (`def f(x=[])`) are evaluated once at definition time and shared across calls, so the fix is `x=None` and creating the list inside. Strong answers explain that function arguments are passed "by object reference": mutating a passed list is visible to the caller, rebinding the name is not.

### Mutability and hashing
Only hashable objects can be dict keys or set members. Built-in immutables (`int`, `str`, `tuple` of hashables, `frozenset`) are hashable. A class that defines `__eq__` without `__hash__` becomes unhashable. Objects equal by `__eq__` must have equal hashes, and the hash must not change while the object is in a dict or set.

### Dunder methods and protocols
The data model lets classes plug into syntax: `__len__`, `__iter__`/`__next__`, `__getitem__`, `__contains__`, `__enter__`/`__exit__` (context managers), `__call__`, `__repr__` vs `__str__`. Duck typing means behavior matters more than inheritance. Good answers mention `__slots__` to save memory and block dynamic attributes, and that `__repr__` should be unambiguous for debugging.

### Classes, MRO and dataclasses
Multiple inheritance uses the C3 linearization method resolution order (`Cls.__mro__`), and `super()` follows the MRO, not just the direct parent. `@dataclass` generates `__init__`, `__repr__` and `__eq__`; `frozen=True` makes instances immutable and hashable; `field(default_factory=list)` avoids shared mutable defaults. Properties (`@property`) replace getters and setters. `@classmethod` gets the class (alternative constructors), `@staticmethod` gets nothing.

### Memory management
CPython uses reference counting plus a cyclic garbage collector for reference cycles. `del` removes a name, not the object. `weakref` lets caches refer to objects without keeping them alive. Strong answers know that small ints and some strings are cached, which is why `is` on them can look like it works.

### Follow-up questions
- Why is `def append(item, items=[])` a bug, and how do you fix it?
- What is the difference between a shallow and a deep copy of a nested list?
- How does `super()` decide which method to call with multiple inheritance?

## Built-in Data Structures

### list, tuple, dict, set complexity
`list` is a dynamic array: O(1) index and amortized O(1) append, O(n) insert or delete at the front (use `collections.deque` for queues). `dict` and `set` are hash tables with average O(1) lookup; dicts keep insertion order since Python 3.7. `x in list` is O(n), `x in set` is O(1) on average. Tuples are immutable and hashable if their contents are.

### collections and heapq
`defaultdict` (no KeyError for missing keys), `Counter` (counting, `most_common`), `deque` (O(1) appends and pops at both ends, `maxlen` for ring buffers), `OrderedDict` (`move_to_end`, handy for LRU caches), `namedtuple`. `heapq` is a min-heap on a plain list: `heappush`, `heappop`, `nlargest`. `bisect` does binary search on sorted lists.

### Comprehensions and iteration
List, dict and set comprehensions are faster and clearer than building with loops. A generator expression `(x for x in ...)` is lazy and uses O(1) memory. `enumerate`, `zip` (with `strict=True` in 3.10+), `itertools` (`chain`, `groupby` which needs sorted input, `islice`, `product`). Modifying a list or dict while iterating over it causes bugs or `RuntimeError`.

### Strings and bytes
`str` is Unicode text, `bytes` is raw bytes; encode and decode explicitly at I/O boundaries. Strings are immutable, so building one with `+=` in a loop is quadratic in the worst case; use `"".join(parts)`. f-strings are the preferred formatting.

### Follow-up questions
- How would you implement an LRU cache, with and without `functools.lru_cache`?
- Why might `if x in my_list` inside a loop be a performance problem?
- How does a dict handle hash collisions?

## Functions, Decorators and Generators

### First-class functions and closures
Functions are objects that can be passed and returned. A closure captures variables from the enclosing scope by reference, which causes the late-binding bug in `[lambda: i for i in range(3)]` (all return 2); fix with a default argument `lambda i=i: i`. `nonlocal` rebinds an enclosing variable, `global` a module one. Scope lookup follows LEGB: local, enclosing, global, built-in.

### *args, **kwargs and parameters
`*args` collects extra positional arguments, `**kwargs` keyword ones. Keyword-only parameters come after `*`, positional-only before `/`. Strong answers use keyword-only arguments for boolean flags to keep call sites readable.

### Decorators
A decorator is a callable that takes a function and returns a replacement, usually a wrapper. Always use `functools.wraps` to keep the name, docstring and signature. A decorator with arguments is a factory that returns a decorator (three levels of nesting). Common uses: caching (`lru_cache`, `cache`), retries, timing, auth checks, registering handlers. Class decorators and `@property` are the same idea.

### Generators and iterators
A function with `yield` returns a generator: lazy, resumable, and single-pass. Generators stream large files or infinite sequences with constant memory. `yield from` delegates to a sub-generator. An iterable has `__iter__`; an iterator also has `__next__` and raises `StopIteration` when done. Exhausted generators yield nothing on a second loop, which is a common bug.

### Context managers
`with` guarantees cleanup via `__enter__`/`__exit__`, even on exceptions. `contextlib.contextmanager` builds one from a generator with a single `yield` inside `try/finally`. `ExitStack` manages a dynamic number of resources.

### Follow-up questions
- Write a `retry(times=3)` decorator out loud: what are the three layers?
- Why does a generator use less memory than a list comprehension, and when is that a disadvantage?
- What does `functools.wraps` actually fix?

## Concurrency: GIL, Threads, Processes and asyncio

### The GIL
In CPython the global interpreter lock lets only one thread execute Python bytecode at a time. Threads still help with I/O-bound work because the GIL is released while waiting on I/O and in many C extensions (NumPy). For CPU-bound work use `multiprocessing` / `ProcessPoolExecutor`, or native code. Python 3.13 ships an experimental free-threaded build (PEP 703) without the GIL; strong candidates mention it but don't assume it's the default.

### threading and concurrent.futures
`ThreadPoolExecutor` and `ProcessPoolExecutor` share the `submit` / `map` / `Future` API. The GIL does not make your code thread-safe: `counter += 1` is several bytecodes and can race, so use `threading.Lock` or a `queue.Queue`. Processes need picklable arguments and pay a startup and serialization cost.

### asyncio
Single-threaded cooperative concurrency on an event loop. `async def` defines a coroutine; `await` yields control while waiting. `asyncio.gather` and `TaskGroup` (3.11+) run coroutines concurrently; `asyncio.timeout` adds deadlines. The classic mistake is calling blocking code (`time.sleep`, `requests`, a sync DB driver) inside a coroutine, which freezes the whole loop; use async libraries (`httpx`, `asyncpg`) or `asyncio.to_thread`. Forgetting to `await` a coroutine means it never runs.

### Choosing a model
I/O-bound with many connections: asyncio. I/O-bound with blocking libraries: threads. CPU-bound: processes or a native extension. Good answers also bring up backpressure with bounded queues and semaphores to cap concurrency.

### Follow-up questions
- Your FastAPI endpoint is `async def` but calls `requests.get`. What happens under load?
- Why might adding threads make a CPU-bound Python script slower?
- How would you limit an async crawler to 10 concurrent requests?

## Typing, Testing and Packaging

### Type hints
Hints are not enforced at runtime; checkers like mypy or pyright use them. Know `list[int]`, `dict[str, Any]`, `X | None` (3.10+), `Optional`, `Callable`, `TypeVar` and generics, `Protocol` for structural typing (static duck typing), `TypedDict` for dict shapes, `Literal`, `Final`. Pydantic uses hints for runtime validation, which is a different job from static checking.

### Testing with pytest
Plain `assert` with rich failure output, fixtures for setup and teardown (with scopes like `function` and `session`), `parametrize` for table-driven tests, `monkeypatch` and `unittest.mock` (`patch` where the name is looked up, not where it is defined). Strong answers separate unit tests from integration tests, avoid over-mocking, and mention coverage and property-based testing (Hypothesis).

### Packaging and environments
Use a virtual environment per project. `pyproject.toml` is the standard project file. Tools: pip with lock files, Poetry, or uv. Pin dependencies for applications; use version ranges for libraries. Know the difference between a module, a package (`__init__.py`), and `if __name__ == "__main__":`. Circular imports usually point to a module design problem.

### Code quality
PEP 8 style, formatters and linters (black, ruff), docstrings, logging instead of `print`, specific exceptions instead of bare `except:`, and "EAFP" (try/except) versus "LBYL" (check first).

### Follow-up questions
- When would you use a `Protocol` instead of an abstract base class?
- You patched `mymodule.requests.get` but the real call still happens. Why?
- How do you make builds reproducible across machines?

## Web Backends: FastAPI and Django

### FastAPI
Built on Starlette and Pydantic: request and response models are validated and documented (OpenAPI) from type hints. Dependency injection with `Depends` handles DB sessions and auth. `async def` endpoints run on the event loop; plain `def` endpoints run in a thread pool, which is safer for blocking libraries. Background tasks, middleware, and lifespan events for startup and shutdown.

### Django
Batteries-included: ORM, migrations, admin, auth, forms, templates. Request flow goes through middleware, URLconf, a view, then a response. Django REST Framework adds serializers and viewsets. Strong answers know the ORM well: querysets are lazy, `select_related` (SQL join for foreign keys) and `prefetch_related` (separate query for many-to-many and reverse relations) fix N+1 queries, `F()` expressions and `update()` avoid race conditions, and `transaction.atomic` wraps work in a transaction.

### Production concerns
Run under a production server (gunicorn with uvicorn workers, or uvicorn directly), configure via environment variables, use connection pooling, add structured logging and health checks, and put slow work in a task queue (Celery, RQ, or arq). Know about migrations on deploy and avoiding long-running locks.

### Follow-up questions
- How do you find and fix an N+1 query in Django?
- What is the difference between `def` and `async def` endpoints in FastAPI?
- Where would you put a 30-second report generation job?
