# Core Python and the Data Model: Iterables, iterators and the iteration protocol

## Iterable vs iterator
An iterable has `__iter__` returning an iterator (lists, dicts, strings, files). An iterator has `__next__` (raising `StopIteration` when exhausted) and an `__iter__` that returns itself. A list can be iterated many times; an iterator only once. `for x in obj` calls `iter(obj)` and then `next()` repeatedly.

## Exhaustion bugs
```python
nums = map(int, data)
total = sum(nums)
count = len(list(nums))  # 0: the iterator is already exhausted
```
Generators, `map`, `filter`, `zip`, file objects and `dict` views' iterators are all single-pass. Convert to a list if you need several passes.

## Writing iterables
The cleanest way is a class whose `__iter__` is a generator function (`yield` items), so each loop gets a fresh iterator. Implementing `__next__` on the container itself makes it single-use, which is usually a design mistake.

## itertools essentials
`chain`, `islice`, `count`, `cycle`, `repeat`, `groupby` (groups only consecutive equal keys, so sort first), `product`, `permutations`, `combinations`, `accumulate`, `tee`, `zip_longest`, `takewhile`, `dropwhile`, `pairwise` (3.10), and `batched` (3.12, with a `strict` option in 3.13).

## Other protocol details
`iter(callable, sentinel)` calls until the sentinel appears (`iter(lambda: f.read(4096), b"")`). `zip(strict=True)` (3.10) raises if lengths differ. `enumerate(seq, start=1)`. `reversed()` needs `__reversed__` or a sequence. Membership tests on iterators consume them.

## Interview questions
- Iterable vs iterator?
- Why does looping twice over a generator give nothing the second time?
- Why must you sort before `itertools.groupby`?
