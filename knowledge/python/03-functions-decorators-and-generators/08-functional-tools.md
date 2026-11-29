# Functions, Decorators and Generators: map, filter, reduce, partial and singledispatch

## map and filter
`map(f, xs)` and `filter(pred, xs)` return lazy iterators. `map` accepts several iterables (`map(operator.add, a, b)`). `filter(None, xs)` keeps truthy values. Comprehensions are generally preferred for readability, but `map` with an existing function (`map(int, line.split())`) is concise.

## reduce
`functools.reduce(f, xs, initial)` folds a sequence into one value. Explicit loops or built-ins (`sum`, `math.prod`, `max`, `any`, `"".join`) are usually clearer; always pass `initial` to handle empty input.

## partial
`functools.partial(func, *args, **kwargs)` returns a callable with some arguments pre-filled: `int_from_hex = partial(int, base=16)`. It's picklable (unlike lambdas), which matters for `multiprocessing`, and introspectable (`.func`, `.args`, `.keywords`). `partialmethod` works for methods.

## singledispatch
Function overloading based on the type of the first argument:
```python
@functools.singledispatch
def to_json(obj): raise TypeError(type(obj))
@to_json.register
def _(obj: datetime): return obj.isoformat()
@to_json.register
def _(obj: Decimal): return str(obj)
```
`singledispatchmethod` does the same for methods. It's an extensible alternative to `isinstance` chains. For matching on structure, `match` statements (3.10) are another option.

## operator module
`itemgetter(1)`, `attrgetter("name")`, `methodcaller("strip")`, and operator functions (`operator.mul`) avoid lambdas, run faster, and make sort keys readable: `sorted(users, key=attrgetter("last", "first"))`.

## Pure functions
Prefer functions without side effects for business logic: they're easy to test, cache and parallelize. Keep I/O at the edges.

## Interview questions
- Why might you use `partial` instead of a lambda with multiprocessing?
- How does `singledispatch` choose an implementation?
- Comprehension or `map`: which do you prefer and why?
