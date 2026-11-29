# Web Backends: FastAPI and Django — Performance and scaling Python web services

## Deployment model
Python processes are limited by the GIL, so scale with multiple worker processes per machine (Gunicorn with sync, gthread or Uvicorn workers; roughly 2–4 workers per core for sync apps, about one per core for async) and horizontally behind a load balancer. Keep services stateless: sessions in Redis or the database, files in object storage.

## Find the bottleneck first
Most latency comes from the database and external calls, not Python itself. Use APM and tracing (OpenTelemetry, Sentry, Datadog), database slow-query logs, `EXPLAIN ANALYZE`, and profiling (`py-spy`, `pyinstrument`) on real traffic.

## Database
Fix N+1 queries, add indexes, paginate, fetch only needed columns, use connection pooling (PgBouncer in transaction mode), read replicas for heavy reads, and keep transactions short.

## Caching
HTTP caching (ETags, `Cache-Control`, CDN for public responses), application caching in Redis (cache-aside with TTLs and explicit invalidation), and memoization of expensive computations. Watch for cache stampedes (use locks or early recomputation) and stale data.

## Async and background work
Use async I/O for high fan-out to external services. Move slow work (emails, reports, image processing, LLM calls) to task queues so requests return quickly; return 202 Accepted with a status endpoint for long jobs.

## Serialization and payloads
Use fast JSON libraries (`orjson`, which FastAPI supports via `ORJSONResponse`), compress responses (gzip or brotli), and avoid returning huge payloads.

## Resilience
Timeouts on every outbound call, retries with exponential backoff and jitter for idempotent operations, circuit breakers, rate limiting, health checks (liveness vs readiness), and graceful shutdown.

## Interview questions
- Your Django API is slow. How do you investigate?
- How many Gunicorn workers would you run and why?
- How do you prevent a cache stampede?
