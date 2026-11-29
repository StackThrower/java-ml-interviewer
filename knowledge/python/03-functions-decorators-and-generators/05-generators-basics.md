# Functions, Decorators and Generators: Generators and yield

## Generator functions
A function containing `yield` returns a generator object when called; no code runs until the first `next()`. Each `yield` produces a value and suspends the frame, preserving local state, until the next `next()`. When the function returns, `StopIteration` is raised (a `return value` becomes `StopIteration.value`).
```python
def read_chunks(f, size=65536):
    while chunk := f.read(size):
        yield chunk
```

## Why generators
Lazy evaluation and constant memory: process a 50 GB log file line by line, produce infinite sequences, and build pipelines of small composable steps:
```python
lines = (l for l in open(path))
errors = (l for l in lines if "ERROR" in l)
codes = (parse_code(l) for l in errors)
```
Nothing is read until the final consumer iterates.

## yield from
`yield from iterable` delegates to a sub-generator: it yields all its values, forwards `send` and `throw` calls, and evaluates to the sub-generator's return value. It simplifies recursive generators (tree traversal).

## Single pass and cleanup
A generator can be iterated once. If a consumer stops early, the generator is closed on garbage collection (`GeneratorExit` is raised at the paused `yield`), so `try`/`finally` or `with` inside generators still run cleanup. Call `close()` explicitly or use `contextlib.closing` for deterministic cleanup.

## Generators vs lists
Return a list when callers need `len`, indexing, multiple passes, or the data is small. Return a generator for large or unbounded data and streaming pipelines.

## Interview questions
- What happens when you call a generator function?
- Write a generator that yields Fibonacci numbers.
- What does `yield from` do beyond a for-loop with `yield`?
