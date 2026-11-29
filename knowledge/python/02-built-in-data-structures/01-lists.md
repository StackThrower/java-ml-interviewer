# Built-in Data Structures: Lists

## Implementation
A CPython `list` is a dynamic array of pointers to objects. Indexing and `len` are O(1). `append` is amortized O(1) because the array over-allocates on growth. `insert(0, x)` and `pop(0)` are O(n) since every element shifts, so use `collections.deque` for queues. `x in list` is O(n).

## Complexity summary
| Operation | Cost |
|---|---|
| `lst[i]`, `lst[i] = v`, `len`, `append`, `pop()` | O(1) (append amortized) |
| `insert(i, x)`, `pop(i)`, `remove(x)`, `x in lst` | O(n) |
| slicing `lst[a:b]` | O(b - a) |
| `sort()` | O(n log n) |

## Sorting
`list.sort()` sorts in place and returns `None` (a common bug: `x = lst.sort()`); `sorted(iterable)` returns a new list. Both use Timsort (Powersort since 3.11), which is stable and very fast on partially ordered data, so you can sort by multiple keys with successive stable sorts. Use `key=` functions (`key=str.lower`, `key=operator.itemgetter(1)`) rather than comparison functions; `functools.cmp_to_key` adapts old-style comparators.

## Slicing
Slices create shallow copies: `lst[:]` copies, `lst[::-1]` reverses, `lst[::2]` takes every second element. Slice assignment can resize: `lst[1:3] = [9, 9, 9]`. `del lst[:2]` removes a range.

## Comprehensions
`[f(x) for x in xs if cond(x)]` is faster and clearer than building with `append` in a loop. Avoid comprehensions purely for side effects.

## Pitfalls
`[[]] * n` repeats the same inner list. Modifying a list while iterating over it skips elements; iterate over a copy or build a new list. `lst += other` mutates in place (affecting other references), while `lst = lst + other` creates a new list.

## Interview questions
- Why is `pop(0)` slow and what should you use instead?
- `sort()` vs `sorted()`?
- How does a stable sort help multi-key sorting?
