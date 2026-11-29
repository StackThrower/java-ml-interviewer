# Functions, Decorators and Generators: Class decorators, decorator classes and typing decorators

## Decorators implemented as classes
A class with `__call__` can be a decorator and keeps state as attributes (for example, a call counter). Pitfall: an instance stored as a class attribute doesn't bind as a method, because it isn't a descriptor. Implement `__get__` or prefer a function-based decorator for methods.

## Class decorators
A function that receives and returns a class. `@dataclass`, `@functools.total_ordering` and registration decorators work this way. It's a simpler alternative to metaclasses for adding methods or registering classes.

## Decorating methods
Function decorators work on methods because `self` arrives in `*args`. Order matters with built-ins: `@classmethod` or `@staticmethod` should normally be outermost (top). `functools.cached_property` replaces the common "compute once" property pattern, and `functools.cache` on methods keeps `self` alive in the cache, a potential memory leak.

## Preserving signatures for type checkers
Use `ParamSpec` (3.10) to type decorators:
```python
from typing import Callable, ParamSpec, TypeVar
P = ParamSpec("P"); R = TypeVar("R")
def logged(func: Callable[P, R]) -> Callable[P, R]:
    @functools.wraps(func)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        return func(*args, **kwargs)
    return wrapper
```
Python 3.12 allows the shorter `def logged[**P, R](func: Callable[P, R]) -> Callable[P, R]`. `Concatenate` describes decorators that add or remove a parameter.

## Metaclasses briefly
A metaclass is the class of a class (`type` by default) and controls class creation. Use cases: ORMs and plugin registries. Most needs are met more simply by class decorators or `__init_subclass__`.

## Interview questions
- How would you type a decorator so IDEs keep the original signature?
- What's the risk of `@lru_cache` on instance methods?
- When would you pick `__init_subclass__` over a metaclass?
