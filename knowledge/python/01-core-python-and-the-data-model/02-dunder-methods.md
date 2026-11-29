# Core Python and the Data Model: Special (dunder) methods

## The data model
Python's syntax and built-ins call special methods on objects: `len(x)` calls `x.__len__()`, `x[k]` calls `__getitem__`, `a + b` calls `a.__add__(b)`, `for` uses `__iter__`, `with` uses `__enter__`/`__exit__`. Implementing these makes your classes behave like built-in types.

## Representation
`__repr__` should be unambiguous, ideally valid code (`Point(x=1, y=2)`), for developers and debugging; `__str__` is the readable form for users. If only `__repr__` is defined, `str()` falls back to it. f-strings support `!r` and `__format__` for format specs.

## Containers and iteration
`__len__`, `__getitem__`, `__setitem__`, `__delitem__`, `__contains__` (`in`), `__iter__`, `__reversed__`. Defining `__getitem__` with integer indices alone makes an object iterable through the legacy sequence protocol. `__bool__` (or `__len__`) controls truthiness.

## Operators
Arithmetic: `__add__`, `__mul__`, etc. Reflected versions (`__radd__`) run when the left operand doesn't support the operation, which is how `sum()` works with a start value of 0 and how `2 * vector` works. In-place versions (`__iadd__`) let mutable types modify themselves; if missing, `a += b` falls back to `a = a + b`. Return `NotImplemented` (not raise) for unsupported types so Python can try the other operand.

## Comparison and hashing
`__eq__`, `__lt__`, etc.; `functools.total_ordering` fills in the rest from `__eq__` and one ordering method. Defining `__eq__` sets `__hash__` to `None`, making instances unhashable, unless you also define `__hash__`. Objects that compare equal must have equal hashes, and the hash must not change while the object is in a set or dict.

## Callables and attribute access
`__call__` makes instances callable. `__getattr__` runs only when normal lookup fails; `__getattribute__` runs for every access (easy to recurse infinitely). `__init_subclass__` and `__class_getitem__` customize subclassing and generic syntax.

## Interview questions
- Difference between `__repr__` and `__str__`?
- Why does defining `__eq__` make objects unhashable?
- When is `__radd__` called?
