# Core Python and the Data Model: __slots__, object size and memory

## __dict__ per instance
By default every instance stores attributes in its own `__dict__`, which is flexible but memory-heavy (a dict per object). Since Python 3.3, key-sharing dictionaries reduce this cost for instances of the same class, and 3.11+ further inlines attribute storage, but the overhead is still notable for millions of objects.

## __slots__
```python
class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y): self.x, self.y = x, y
```
Declaring `__slots__` replaces the per-instance dict with fixed descriptors, cutting memory substantially and making attribute access slightly faster. Trade-offs: you can't add new attributes (typos raise `AttributeError`, which is a bonus), there's no `__dict__` unless you add it to slots, weak references need `__weakref__` in slots, and every class in the hierarchy must define slots or the benefit is lost. `@dataclass(slots=True)` (3.10) generates them.

## Measuring memory
`sys.getsizeof` gives the shallow size only. `tracemalloc` tracks allocations by line, and `pympler` or `memray` give deeper profiles.

## Small object optimizations
CPython caches small ints (-5 to 256), interns identifier-like strings, uses free lists for some types, and `pymalloc` handles small allocations. Lists over-allocate to make `append` amortized O(1).

## Large data
For numeric data, use `array.array`, NumPy arrays or pandas instead of lists of Python objects (each float in a list is a separate 24-byte object plus an 8-byte pointer). Generators avoid materializing large sequences.

## Interview questions
- What does `__slots__` do and what are its downsides?
- Why is a list of a million floats much bigger than a NumPy array?
- How do you find what's using memory in a Python process?
