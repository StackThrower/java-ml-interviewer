# Built-in Data Structures: The collections module

## defaultdict
`defaultdict(list)` creates a missing key's value by calling the factory, which is ideal for grouping (`groups[key].append(item)`) and counting (`defaultdict(int)`). Pitfall: merely reading `d[missing]` inserts the key; use `in` or `.get()` to check without inserting.

## Counter
A dict subclass for counting hashable items: `Counter(words).most_common(3)`. It supports arithmetic (`c1 + c2`, `c1 - c2` dropping non-positive counts, `&` for min, `|` for max), `update`, `subtract`, `total()` (3.10), and missing keys return 0 without inserting. Great for anagram checks (`Counter(a) == Counter(b)`).

## deque
A double-ended queue implemented as a doubly linked list of fixed-size blocks: O(1) `append`, `appendleft`, `pop` and `popleft`; O(n) indexing in the middle. `deque(maxlen=n)` keeps only the last n items, handy for sliding windows and recent-history buffers. `rotate(k)` shifts items. Use it for BFS queues instead of `list.pop(0)`. Individual `append`/`popleft` calls are thread-safe in CPython.

## OrderedDict
Regular dicts are ordered now, but `OrderedDict` still adds `move_to_end(key, last=True)` and `popitem(last=False)`, plus order-sensitive equality. That makes it a simple LRU cache building block.

## ChainMap
Groups several mappings into one view, searching them in order: useful for layered configuration (CLI args → environment → defaults) and scopes. Writes go to the first mapping.

## namedtuple
The factory form of `typing.NamedTuple`: `Point = namedtuple("Point", "x y")`. It has `_replace`, `_asdict` and `_fields`.

## Interview questions
- Implement an LRU cache with `OrderedDict`.
- Why use `deque` for a BFS queue?
- How would you find the most common words in a file?
