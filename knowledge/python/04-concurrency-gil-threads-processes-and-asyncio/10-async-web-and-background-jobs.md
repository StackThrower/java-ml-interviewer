# Concurrency: GIL, Threads, Processes and asyncio — Async in web services and background jobs

## ASGI vs WSGI
WSGI (Flask, classic Django) handles one request per worker thread or process. ASGI (FastAPI/Starlette, Django async views, Litestar) runs on an event loop with Uvicorn or Hypercorn and supports websockets and long-lived connections. Production deployments run several worker processes (Gunicorn with Uvicorn workers, or `uvicorn --workers`) to use all cores.

## FastAPI specifics
`async def` endpoints run on the event loop, so they must not block. Plain `def` endpoints run in a thread pool automatically, which is the right choice when using blocking libraries. Mixing a blocking driver inside `async def` is the most common FastAPI performance bug. Dependencies follow the same rule.

## Connection pools
Create HTTP clients and database pools once at startup (FastAPI lifespan events) and reuse them. Size database pools to what the database can handle across all workers: workers × pool size must stay under `max_connections`.

## Background work
- In-process: FastAPI `BackgroundTasks` run after the response is sent, in the same process. That's fine for small tasks but lost on crashes or restarts.
- Task queues: Celery (with Redis or RabbitMQ), RQ, Dramatiq, Arq (async), or Temporal for durable workflows. They give retries, scheduling, and separate scaling of workers.
- Design tasks to be idempotent (they may run twice), pass IDs rather than large objects, and set time limits.

## Streaming
Async generators can stream responses (`StreamingResponse`), server-sent events, or LLM tokens without buffering everything. Handle client disconnects (cancellation) to stop wasted work.

## Graceful shutdown
Stop accepting new requests, finish in-flight work with a timeout, close pools, and let workers acknowledge queue messages only after completion (`acks_late` in Celery).

## Interview questions
- When should a FastAPI endpoint be `def` rather than `async def`?
- How would you run a 10-minute report generation triggered by an API call?
- Why must background tasks be idempotent?
