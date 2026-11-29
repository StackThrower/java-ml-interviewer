# Core Python and the Data Model: Classes, inheritance, MRO and super()

## Class vs instance attributes
Attributes defined in the class body are shared by all instances; assigning `self.x` creates an instance attribute that shadows the class one. A mutable class attribute (`items = []`) is shared across instances, which is a classic bug.

## Method types
Instance methods receive `self`. `@classmethod` receives the class (`cls`), which is ideal for alternative constructors (`Date.from_iso(s)`) that work correctly in subclasses. `@staticmethod` receives nothing and is just a namespaced function.

## Multiple inheritance and MRO
Python supports multiple inheritance. The method resolution order (MRO) is computed by C3 linearization: a child comes before its parents, and the order of bases is preserved. Inspect it with `Class.__mro__` or `Class.mro()`. Inconsistent hierarchies raise `TypeError` at class creation.

## super()
`super()` returns a proxy that delegates to the next class in the MRO of the instance, not necessarily the parent class. In cooperative multiple inheritance (mixins), every class calls `super().__init__(**kwargs)`, passing along arguments it doesn't consume, so each `__init__` in the diamond runs exactly once.

## Mixins and ABCs
Mixins add focused behavior (`JsonMixin`, `LoggingMixin`) and shouldn't hold much state. `abc.ABC` with `@abstractmethod` prevents instantiation until all abstract methods are implemented. `collections.abc` ABCs (`Mapping`, `Sequence`, `Iterable`) give you mixin methods for free when you implement the core ones.

## Privacy
There's no real private: `_name` is a convention, `__name` triggers name mangling (`_Class__name`) to avoid clashes in subclasses, not for security.

## Interview questions
- What does `super()` do in a diamond hierarchy?
- `classmethod` vs `staticmethod`?
- Why is a mutable class attribute dangerous?
