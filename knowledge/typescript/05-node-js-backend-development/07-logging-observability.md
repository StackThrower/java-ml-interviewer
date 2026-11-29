# Node.js Backend Development: Logging, monitoring and tracing

## Structured logging
Log JSON with consistent fields so logs are searchable: timestamp, level, message, request ID, user ID (if allowed), route, duration and error details. pino is the fast default (Fastify uses it natively; `pino-http` for Express). Avoid `console.log` in services: it's synchronous to terminals and unstructured. Never log secrets, tokens, passwords or full payment data; use redaction options.

## Request context
Generate or accept a request ID (`x-request-id`, or the W3C `traceparent` header) at the edge and attach it to every log line. `AsyncLocalStorage` (from `node:async_hooks`) carries per-request context across `await` boundaries without passing it through every function.

## Metrics
Expose RED metrics (rate, errors, duration) per route, plus event loop lag, heap usage, GC pauses, database pool usage and queue depths. `prom-client` exports Prometheus metrics; OpenTelemetry metrics work with many backends. Alert on symptoms users feel (error rate, latency SLOs) rather than every CPU spike.

## Distributed tracing
OpenTelemetry's Node SDK auto-instruments HTTP, Express, Fastify, `pg`, Redis, gRPC and more, creating spans for each operation and propagating context across services. Traces show where time goes in a request spanning several services. Sample to control cost (head-based, or tail-based to keep errors and slow requests).

## Error tracking
Sentry or similar for grouped exceptions with stack traces (with source maps), release tracking, and breadcrumbs.

## Health checks
A liveness endpoint (is the process alive and the event loop responsive?) and a readiness endpoint (can it serve traffic: database reachable, warm-up done?). Keep liveness cheap; failing liveness on a downstream outage causes restart storms.

## Interview questions
- How do you correlate logs from one request across services?
- What does `AsyncLocalStorage` do?
- Liveness vs readiness checks?
