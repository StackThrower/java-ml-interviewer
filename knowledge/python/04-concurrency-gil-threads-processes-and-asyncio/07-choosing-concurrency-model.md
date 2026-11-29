# Concurrency: GIL, Threads, Processes and asyncio — Choosing a concurrency model

## Classify the workload
- **I/O-bound** (waiting on network, disk, databases): threads or asyncio.
- **CPU-bound** (parsing, numeric work, image processing in pure Python): processes, native extensions that release the GIL, or the free-threaded build.
- **Mixed**: an asyncio server that offloads CPU work to a process pool (`loop.run_in_executor(process_pool, fn, data)`) and blocking libraries to threads (`asyncio.to_thread`).

## Comparison
| | threading | asyncio | multiprocessing |
|---|---|---|---|
| Parallel CPU | no (with GIL) | no | yes |
| Scale of concurrent I/O | hundreds | tens of thousands | limited by memory |
| Shared memory | yes (needs locks) | yes (single thread) | no (IPC, pickling) |
| Library support | any blocking library | needs async libraries | any picklable work |
| Switching | preemptive | cooperative at `await` | OS scheduling |

## Practical examples
- Web scraping 10,000 pages: asyncio with `httpx` and a semaphore.
- Calling a blocking SDK 50 times in parallel: `ThreadPoolExecutor`.
- Resizing 100,000 images: `ProcessPoolExecutor` (or Pillow, which releases the GIL for some operations, with threads).
- Data pipelines: often better solved with vectorized libraries (NumPy, Polars) or distributed frameworks (Dask, Ray, Spark) than hand-written concurrency.
- Background jobs in web apps: a task queue (Celery, RQ, Dramatiq, Arq) with separate worker processes.

## Overheads
Threads cost OS resources (stack memory, context switches). Tasks are cheap (a few KB). Processes cost the most memory and startup time. Measure throughput and latency rather than assuming.

## Interview questions
- Which model would you use for a websocket server with 50,000 clients?
- How do you run CPU-heavy work from an asyncio app without blocking it?
