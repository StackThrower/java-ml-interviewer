# Core Python and the Data Model: Exceptions and error handling

## Hierarchy
`BaseException` is the root, with `SystemExit`, `KeyboardInterrupt`, `GeneratorExit` and `Exception` beneath it. Application code catches `Exception` subclasses; catching `BaseException` (or a bare `except:`) also swallows Ctrl+C and `sys.exit`.

## try/except/else/finally
`else` runs only if no exception occurred, which keeps the `try` block minimal so you don't accidentally catch errors from unrelated code. `finally` always runs. Catch specific exceptions and as late as you can meaningfully handle them.

## EAFP vs LBYL
Python favors "easier to ask forgiveness than permission": `try: v = d[k] except KeyError: ...` instead of checking first, which also avoids race conditions (check-then-open on files). Use LBYL when failure is common and exceptions would be expensive.

## Chaining
`raise AppError("failed to load config") from err` sets `__cause__` and shows "The above exception was the direct cause". An exception raised inside an `except` block implicitly sets `__context__`. `raise ... from None` suppresses the context. Use a bare `raise` to re-raise while preserving the traceback.

## Custom exceptions
Define a base exception for your library (`class PaymentError(Exception)`) with specific subclasses, so callers can catch broadly or narrowly. Add context as attributes.

## Exception groups (3.11)
`ExceptionGroup` bundles several exceptions, raised by `asyncio.TaskGroup` when multiple tasks fail. Handle them with `except* ValueError:`, where each clause handles the matching subset. `add_note()` attaches extra context to an exception.

## Interview questions
- Why avoid bare `except:`?
- What is the purpose of the `else` clause?
- `raise X from e` vs `raise X`?
- What is `except*` for?
