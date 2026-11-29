# Concurrency: GIL, Threads, Processes and asyncio — Multiprocessing and ProcessPoolExecutor

## Why processes
Each process has its own interpreter and GIL, so CPU-bound Python code runs truly in parallel across cores. The cost: no shared memory by default, process startup time, and data passed between processes must be serialized (pickled).

## ProcessPoolExecutor
```python
from concurrent.futures import ProcessPoolExecutor
with ProcessPoolExecutor() as pool:
    results = list(pool.map(heavy_compute, items, chunksize=100))
```
Functions and arguments must be picklable: top-level functions (not lambdas or nested functions), picklable arguments, and results small enough to transfer cheaply. `chunksize` reduces IPC overhead for many small tasks. Guard the entry point with `if __name__ == "__main__":`, otherwise child processes re-run module code under spawn.

## Start methods
- `fork` (historically the Linux default): fast copy-on-write, but forking a process that has threads can deadlock (locks copied in a held state). Python 3.14 changed the default on Linux to `forkserver`.
- `spawn` (Windows and macOS default): starts a fresh interpreter and re-imports the main module, which is safer but slower.
- `forkserver`: forks from a clean server process.
Set explicitly with `multiprocessing.get_context("spawn")`.

## Sharing data
`multiprocessing.Queue` and `Pipe` for messages, `Value`/`Array` and `shared_memory.SharedMemory` for raw shared buffers (good with NumPy), and `Manager` proxies for shared dicts and lists (convenient but slow). Large read-only data can be inherited via fork copy-on-write, though reference counting touches objects and gradually copies pages.

## Pitfalls
Pickling overhead can exceed the computation for small tasks; memory multiplies per worker; exceptions in workers are re-raised in the parent with less context; zombie processes if pools aren't closed.

## Interview questions
- When would you use processes instead of threads?
- Why must functions sent to a process pool be top-level?
- What's the danger of `fork` in a multithreaded program?
