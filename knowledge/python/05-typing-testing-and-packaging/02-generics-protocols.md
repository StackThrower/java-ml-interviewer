# Typing, Testing and Packaging: Generics, TypeVar and Protocols

## Generic functions and classes
Python 3.12 syntax (PEP 695):
```python
def first[T](items: list[T]) -> T: return items[0]

class Stack[T]:
    def __init__(self) -> None: self._items: list[T] = []
    def push(self, item: T) -> None: self._items.append(item)
    def pop(self) -> T: return self._items.pop()
```
Older equivalent: `T = TypeVar("T")` and `class Stack(Generic[T])`. Bounds restrict type parameters (`def biggest[T: Comparable](xs: list[T]) -> T`), and constraints list allowed types (`[T: (str, bytes)]`). TypeVar defaults arrived in 3.13 (PEP 696).

## Variance
`list[Dog]` is not a `list[Animal]` because lists are mutable (invariant). Read-only types like `Sequence[Dog]` are covariant and are acceptable where `Sequence[Animal]` is expected. Callables are contravariant in their parameters. This is why APIs should accept `Sequence` or `Iterable` rather than `list`.

## Protocols (structural typing)
```python
from typing import Protocol
class SupportsClose(Protocol):
    def close(self) -> None: ...
def shutdown(resources: list[SupportsClose]) -> None: ...
```
Any class with a matching `close` method satisfies the protocol without inheriting from it: static duck typing. `@runtime_checkable` allows `isinstance` checks (method presence only, not signatures). Protocols decouple modules and make testing with fakes easy; abstract base classes require explicit inheritance (nominal typing).

## Self and overloads
`typing.Self` (3.11) types fluent methods and alternative constructors. `@overload` declares several signatures for one implementation (for example, a return type that depends on a `Literal` flag).

## Interview questions
- Protocol vs ABC: when do you use each?
- Why is `list` invariant but `Sequence` covariant?
- Write a generic function that returns the first element of a list.
