# Core Python and the Data Model: dataclasses, NamedTuple and Enum

## dataclasses
`@dataclass` generates `__init__`, `__repr__` and `__eq__` from annotated fields. Options: `frozen=True` (immutable and hashable), `order=True` (comparison methods), `slots=True` (3.10), `kw_only=True` (3.10). Mutable defaults require `field(default_factory=list)`; a plain `[]` default raises `ValueError`. `__post_init__` handles validation or derived fields; `field(init=False)`, `repr=False` and `compare=False` tune individual fields. `dataclasses.replace(obj, x=1)` makes modified copies, and `asdict`/`astuple` convert recursively.

## Hashing rules
With `eq=True` (the default) and `frozen=False`, `__hash__` is set to `None`, so instances aren't hashable. `frozen=True` generates a hash from the fields. `unsafe_hash=True` forces one, which is risky for mutable objects.

## NamedTuple
`class Point(NamedTuple): x: int; y: int` creates an immutable tuple subclass with named fields. It's lightweight, unpackable, and works anywhere a tuple is expected, but tuple behavior can be surprising (`Point(1, 2) == (1, 2)` is True).

## Pydantic and attrs
`attrs` inspired dataclasses and adds validators and converters. Pydantic models validate and coerce data at runtime from type hints, the choice for parsing external input (APIs, configuration); dataclasses don't validate types.

## Enum
`class Color(Enum): RED = 1` creates singleton members compared with `is`. `auto()` assigns values. `IntEnum` and `StrEnum` (3.11) also behave like `int`/`str`, which is handy for serialization but weakens type safety. `Flag`/`IntFlag` support bitwise combinations. `@unique` forbids aliases. Lookup by value is `Color(1)` and by name is `Color["RED"]`.

## Interview questions
- How do you give a dataclass a list default?
- dataclass vs NamedTuple vs Pydantic: when to use each?
- Why isn't a regular dataclass hashable?
