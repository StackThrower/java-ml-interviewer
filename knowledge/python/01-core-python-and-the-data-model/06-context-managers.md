# Core Python and the Data Model: Context managers and the with statement

## Protocol
`with expr as x:` calls `expr.__enter__()` (its return value is bound to `x`), runs the block, and then always calls `__exit__(exc_type, exc, tb)`, even on exceptions or `return`. If `__exit__` returns a truthy value, the exception is suppressed. Typical uses: files, locks, database transactions, temporary state changes, timing.

## Writing one with a class
```python
class Timer:
    def __enter__(self):
        self.start = time.perf_counter(); return self
    def __exit__(self, exc_type, exc, tb):
        self.elapsed = time.perf_counter() - self.start
        return False  # don't swallow exceptions
```

## contextlib.contextmanager
```python
@contextmanager
def transaction(conn):
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
```
Code before `yield` is setup, after it is teardown. Wrap `yield` in `try`/`finally` or `try`/`except`, or cleanup won't run when the block raises.

## Useful contextlib tools
`suppress(FileNotFoundError)`, `closing(obj)`, `redirect_stdout`, `nullcontext()` (an optional context manager), `ExitStack` for a dynamic number of context managers (opening N files), `chdir` (3.11). Async versions: `async with`, `__aenter__`/`__aexit__`, `asynccontextmanager`, `AsyncExitStack`.

## Multiple managers
`with open(a) as f, open(b) as g:`; since 3.10, parenthesized multi-line forms are officially supported.

## Interview questions
- What happens if an exception is raised inside a `with` block?
- How do you write a context manager without a class?
- When would you use `ExitStack`?
