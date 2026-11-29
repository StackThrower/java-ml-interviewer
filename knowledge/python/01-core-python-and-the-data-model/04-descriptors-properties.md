# Core Python and the Data Model: Descriptors, properties and attribute lookup

## Descriptor protocol
A descriptor is an object defining `__get__`, and optionally `__set__` and `__delete__`, stored as a class attribute. A data descriptor defines `__set__` or `__delete__`; a non-data descriptor defines only `__get__`. `__set_name__(owner, name)` (Python 3.6) tells a descriptor its attribute name.

## Attribute lookup order
For `obj.attr`: data descriptors on the type (searched along the MRO) take priority, then the instance `__dict__`, then non-data descriptors and plain class attributes, then `__getattr__` as a fallback. This is why a `property` (data descriptor) can't be shadowed by an instance attribute, while methods (non-data descriptors) can be.

## Functions are descriptors
Plain functions implement `__get__`; accessing `obj.method` returns a bound method with `self` filled in. `classmethod`, `staticmethod` and `property` are all descriptors, as are `__slots__` entries and Django model fields.

## property
```python
class Account:
    def __init__(self, balance): self.balance = balance
    @property
    def balance(self): return self._balance
    @balance.setter
    def balance(self, v):
        if v < 0: raise ValueError("negative")
        self._balance = v
```
Start with plain attributes and switch to a property later without changing callers, which is why getters and setters aren't idiomatic in Python. `functools.cached_property` computes once and stores the result in the instance dict (a non-data descriptor).

## Custom descriptor example
A reusable validator (`class Positive: def __set__(self, obj, v): ...`) applied to many fields removes repetitive property code. This is how ORMs and validation libraries work.

## Interview questions
- How does Python bind `self` to methods?
- Data vs non-data descriptor, and why does it matter?
- When would you write a descriptor instead of a property?
