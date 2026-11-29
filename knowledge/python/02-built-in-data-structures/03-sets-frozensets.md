# Built-in Data Structures: Sets and frozensets

## Implementation
A `set` is a hash table of keys without values. Membership, add and remove are O(1) on average. Elements must be hashable. Iteration order is arbitrary and can differ between runs for strings (hash randomization), so never rely on it.

## Operations
Union `a | b`, intersection `a & b`, difference `a - b`, symmetric difference `a ^ b`, subset `a <= b`, proper subset `a < b`, and `isdisjoint`. The method forms (`a.union(iterable)`) accept any iterable; the operators require sets. In-place versions: `|=`, `&=`, `-=`.

## Typical uses
- Fast membership tests: converting a list used for repeated `in` checks to a set turns an O(n·m) loop into O(n + m).
- De-duplication: `set(items)` loses order; `list(dict.fromkeys(items))` keeps it.
- Comparing collections: which IDs were added or removed between two snapshots.
- Tracking visited nodes in graph traversal.

## frozenset
An immutable, hashable set. It can be a dict key or an element of another set (for example, a set of edges as `frozenset({u, v})` for undirected graphs).

## Literal pitfalls
`{}` is an empty dict, not a set; use `set()`. Set comprehensions: `{x % 3 for x in nums}`.

## Performance notes
Building a set has a cost, so for one or two lookups in a small list a linear scan can be cheaper. Sets use more memory than lists (the table is kept sparse). `x in set` uses hashing, so a custom class with a poor `__hash__` (returning a constant) degrades to O(n).

## Interview questions
- Find elements present in list A but not in list B efficiently.
- How do you de-duplicate while preserving order?
- When would you use a `frozenset`?
