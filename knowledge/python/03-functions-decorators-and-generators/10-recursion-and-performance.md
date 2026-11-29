# Functions, Decorators and Generators: Recursion, call overhead and performance

## Recursion limits
CPython doesn't optimize tail calls. The default recursion limit is 1000 frames (`sys.setrecursionlimit` raises it, but deep recursion can still crash the C stack). Convert deep recursion into iteration with an explicit stack (DFS) or use bottom-up dynamic programming. Since 3.12, pure-Python recursion depth is less tied to the C stack, but the limit remains.

## Function call overhead
Python function calls are relatively expensive (creating a frame, binding arguments), though 3.11 made them much cheaper with inlined Python-to-Python calls. In hot loops: avoid tiny helper calls, hoist attribute lookups (`append = result.append`), and prefer built-ins implemented in C (`sum`, `map` with a built-in, `sorted`, `str.join`, `collections.Counter`).

## Profiling first
`cProfile` plus `pstats` or `snakeviz` gives deterministic call statistics. `py-spy` samples production processes with low overhead and draws flame graphs. `line_profiler` shows per-line cost, and `timeit` compares small snippets reliably (it disables GC and repeats runs).

## Speeding up hot code
1. Use a better algorithm or data structure (sets instead of list scans).
2. Vectorize with NumPy or pandas.
3. Cache results (`functools.cache`).
4. Move hot paths to compiled code: Cython, Numba (JIT for numeric code), mypyc, or Rust via PyO3.
5. Parallelize CPU-bound work with processes, or use the free-threaded build in 3.13+.

## Generators and memory
Generators trade a little per-item overhead for constant memory. For CPU-heavy tight loops over small data, lists can be faster; for big data, generators avoid swapping and OOMs.

## Interview questions
- Why can't Python recurse a million levels deep, and how do you work around it?
- How would you find why a Python function is slow?
- Name three ways to speed up numeric Python code.
