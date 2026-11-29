# Built-in Data Structures: Hashing, equality and hashable custom types

## How hash tables use hashes
Dicts and sets compute `hash(key)` to pick a slot, then compare candidates with `==` (after a fast identity check). For correctness, objects that compare equal must have equal hashes. A hash must not change while the object is in a set or dict, otherwise it can't be found anymore.

## Default behavior
User classes inherit identity-based `__eq__` and `__hash__` from `object`: every instance is unique. If you define `__eq__` without `__hash__`, Python sets `__hash__ = None`, making the class unhashable, which protects you from inconsistent behavior.

## Making a type hashable
```python
class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y): self.x, self.y = x, y
    def __eq__(self, o): return isinstance(o, Point) and (self.x, self.y) == (o.x, o.y)
    def __hash__(self): return hash((self.x, self.y))
```
Hash a tuple of the same fields used in `__eq__`. Simplest is `@dataclass(frozen=True)` or a `NamedTuple`.

## Numeric equality across types
`hash(1) == hash(1.0) == hash(True)` because they're equal, so `{1, 1.0, True}` has one element. `float("nan")` is not equal to itself, yet `nan in [nan]` is True because containers check identity first.

## Hash randomization
`str` and `bytes` hashes are salted per process. Don't depend on set iteration order or store `hash()` values. For stable hashes (sharding, caching keys across processes), use `hashlib` (`sha256`) or `zlib.crc32`.

## Interview questions
- Why must equal objects have equal hashes?
- What breaks if you mutate a key after inserting it?
- How do you make a custom class usable as a dict key?
