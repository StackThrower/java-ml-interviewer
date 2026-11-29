# Functions, Decorators and Generators: Function parameters and arguments

## Parameter kinds
```python
def f(pos_only, /, normal, *args, kw_only, **kwargs): ...
```
Parameters before `/` (3.8) are positional-only, which lets you rename them later without breaking callers and mirrors C built-ins. Parameters after `*` or `*args` are keyword-only, which forces readable calls (`connect(host, timeout=5)`). `*args` collects extra positional arguments as a tuple; `**kwargs` collects extra keyword arguments as a dict.

## Unpacking at call sites
`f(*seq, **mapping)` spreads a sequence into positional arguments and a dict into keyword arguments. Several unpackings are allowed in one call (PEP 448).

## Default values
Defaults are evaluated once at definition time, so mutable defaults are shared across calls; use `None` and create the object inside. Defaults are stored in `f.__defaults__` and `f.__kwdefaults__`.

## First-class functions
Functions are objects: they can be passed, returned, stored in dicts (dispatch tables), and have attributes (`__name__`, `__doc__`, `__annotations__`). `lambda` creates small anonymous functions limited to one expression. `operator.itemgetter`, `attrgetter` and `methodcaller` are faster, clearer alternatives to many lambdas.

## functools helpers
`partial(f, x=1)` pre-binds arguments; `reduce` folds a sequence; `singledispatch` gives function overloading by the type of the first argument; `wraps` preserves metadata in decorators; `cache` and `lru_cache` memoize.

## Return values
Functions without `return` return `None`. Returning several values actually returns a tuple. Prefer returning small dataclasses or NamedTuples when there are more than two or three values.

## Interview questions
- What do `/` and `*` mean in a function signature?
- Why use keyword-only arguments?
- What does `*args, **kwargs` capture?
