# Concurrency: GIL, Threads, Processes and asyncio — The Global Interpreter Lock

## What the GIL is
In the standard CPython build, the GIL is a mutex that allows only one thread to execute Python bytecode at a time. It exists because CPython's memory management (reference counting) and many internals aren't thread-safe; a single lock made the interpreter simple and single-threaded code fast.

## Consequences
- CPU-bound pure-Python code doesn't speed up with threads; it can even slow down from contention.
- I/O-bound code does benefit: the GIL is released during blocking I/O (sockets, files, `time.sleep`), so threads overlap waiting.
- C extensions (NumPy, many compression and crypto libraries) release the GIL during heavy computation, so threads can run those in parallel.
- The GIL doesn't make your code thread-safe: a thread can be switched between bytecodes, so `counter += 1` (load, add, store) is still a race. Use locks.

## Switching
Since 3.2 the running thread is asked to release the GIL after a switch interval (`sys.getswitchinterval()`, 5 ms by default), so other threads get a turn.

## Free-threaded Python
PEP 703 added an optional build without the GIL (`python3.13t`), experimental in 3.13 and officially supported (but still optional) in 3.14 via PEP 779. It uses biased reference counting, per-object locks and thread-safe allocators. Single-threaded code runs somewhat slower, and C extensions must be rebuilt and declare free-threading support. Check with `sys._is_gil_enabled()`.

## Choosing a model
I/O-bound with many connections → asyncio. I/O-bound with blocking libraries → threads. CPU-bound → multiprocessing, `ProcessPoolExecutor`, native extensions, or the free-threaded build. Subinterpreters with their own GIL (PEP 684, exposed via `concurrent.interpreters` in 3.14) are another emerging option.

## Interview questions
- Why does Python have a GIL?
- Will threads speed up a CPU-bound function? An I/O-bound one?
- Does the GIL make `x += 1` atomic?
