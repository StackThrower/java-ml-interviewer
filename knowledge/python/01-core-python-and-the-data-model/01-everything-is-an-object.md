# Core Python and the Data Model: Objects, names and references

## Everything is an object
Every value in Python is an object with an identity (`id()`), a type (`type()`), and a value. Variables are names bound to objects, not boxes holding values. Assignment never copies; it binds another name to the same object. `a = b = []` creates one list with two names.

## Mutability
Immutable types: `int`, `float`, `str`, `bytes`, `tuple`, `frozenset`, `None`. Mutable: `list`, `dict`, `set`, `bytearray`, most user-defined objects. A tuple is immutable, but if it holds a list, that list can still change (and the tuple becomes unhashable).

## Argument passing
Python uses "call by object reference" (call by sharing). A function receives references to the caller's objects: mutating a passed list is visible to the caller, but rebinding the parameter (`lst = [1]`) is not.

## is vs ==
`is` compares identity, `==` compares value via `__eq__`. Use `is` only for singletons: `None`, `True`, `False`, sentinel objects. CPython caches small integers (-5 to 256) and interns some strings, so `a is b` may be true for small values by accident; never rely on it.

## Copying
`copy.copy` makes a shallow copy (a new container with the same element references); `copy.deepcopy` recursively copies, handling cycles with a memo dict. `list(x)`, `x[:]`, `dict(x)` and `x.copy()` are shallow. Classic bug: `grid = [[0] * 3] * 3` creates three references to the same inner list.

## Memory management
CPython uses reference counting (objects are freed immediately when the count hits zero) plus a cyclic garbage collector (`gc` module) for reference cycles. `sys.getrefcount` shows counts; `weakref` creates references that don't keep objects alive.

## Interview questions
- What does `def f(x=[])` do on repeated calls?
- Is Python pass-by-value or pass-by-reference?
- Why is `[[0] * 3] * 3` a bug?
