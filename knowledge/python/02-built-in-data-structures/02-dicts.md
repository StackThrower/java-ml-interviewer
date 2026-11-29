# Built-in Data Structures: Dictionaries

## Implementation
A `dict` is a hash table using open addressing. Since Python 3.6 (guaranteed since 3.7), the layout is compact: a sparse index array points into a dense array of entries, which saves memory and preserves insertion order. Lookup, insert and delete are O(1) on average and O(n) in the pathological worst case. The table resizes when about two-thirds full.

## Keys
Keys must be hashable: their `__hash__` must stay constant and agree with `__eq__`. Immutable built-ins (str, int, tuple of hashables, frozenset) work; lists and dicts don't. String hashing is randomized per process (`PYTHONHASHSEED`) to resist hash-flooding attacks, so don't persist `hash()` values. Because `1 == 1.0 == True`, they're the same key.

## Idioms
- `d.get(k, default)` avoids `KeyError`.
- `d.setdefault(k, []).append(v)` groups values (or use `defaultdict(list)`).
- Merge with `d1 | d2` and update in place with `d1 |= d2` (3.9); before that, `{**d1, **d2}`.
- Dict comprehensions: `{k: v for k, v in pairs if v}`.
- Iterate with `.items()`; views (`keys`, `values`, `items`) are live and set-like (`d1.keys() & d2.keys()`).
- `dict.fromkeys(seq)` de-duplicates while keeping order.

## Pitfalls
Changing a dict's size while iterating raises `RuntimeError`; iterate over `list(d)` instead. `dict.fromkeys(keys, [])` shares one list across all keys. Order is insertion order, not sorted order, and equality comparison ignores order (except for `OrderedDict` vs `OrderedDict`).

## Interview questions
- How did dicts become ordered and why is that more memory efficient?
- Why can't a list be a dict key?
- What happens with keys `1` and `True` in the same dict?
