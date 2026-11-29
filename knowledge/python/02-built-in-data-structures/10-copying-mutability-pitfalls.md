# Built-in Data Structures: Mutability pitfalls and copying

## Mutable default arguments
```python
def add(item, bucket=[]):  # the default list is created once, at def time
    bucket.append(item); return bucket
```
Defaults are evaluated once when the function is defined, so every call shares the same list. Use `None` as the default and create a new list inside the function.

## Aliasing
`b = a` makes both names refer to the same list; changes through one show through the other. Functions that mutate arguments should say so (and usually return `None`, as `list.sort` does), while pure functions should return new objects.

## Shallow vs deep copies
`a.copy()`, `list(a)`, `a[:]` and `copy.copy(a)` copy only the outer container. Nested lists or dicts are still shared. `copy.deepcopy` copies recursively (slower, handles cycles); customize with `__copy__` and `__deepcopy__`.

## Multiplying nested lists
`[[0] * 3] * 3` creates three references to one row; setting `grid[0][0] = 1` changes all rows. Use `[[0] * 3 for _ in range(3)]`.

## Modifying while iterating
Removing items from a list while iterating skips elements; changing a dict's size raises `RuntimeError`. Build a new collection with a comprehension or iterate over a copy.

## Tuples containing mutables
`t = ([1],); t[0] += [2]` raises `TypeError` and still mutates the list, a famous quirk: `+=` calls `list.__iadd__` (which succeeds) and then tries to assign to the tuple slot (which fails).

## Immutability as defense
Return tuples or `frozenset`s from APIs, use `types.MappingProxyType` for a read-only dict view, and use frozen dataclasses for value objects.

## Interview questions
- Explain the mutable default argument bug and the fix.
- `copy` vs `deepcopy`?
- What does `t[0] += [2]` do when `t` is a tuple containing a list?
