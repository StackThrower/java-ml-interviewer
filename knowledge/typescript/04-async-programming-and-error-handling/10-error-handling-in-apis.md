# Async Programming and Error Handling: Error handling in HTTP APIs

## Central error middleware
Map error types to responses in one place:
```ts
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ValidationError) return res.status(400).json(problem(400, "Invalid request", err.issues));
  if (err instanceof NotFoundError) return res.status(404).json(problem(404, err.message));
  req.log.error({ err }, "unhandled error");
  res.status(500).json(problem(500, "Internal Server Error"));
});
```
Express 5 catches rejected promises from handlers automatically; NestJS uses exception filters; Fastify uses `setErrorHandler`.

## Error response format
Use a consistent shape such as RFC 9457 Problem Details (`type`, `title`, `status`, `detail`, `instance`) plus a machine-readable error code and a request or trace ID. Never leak stack traces, SQL, or internal hostnames to clients.

## Status codes
400 malformed input or validation errors (some APIs use 422 for semantic validation), 401 not authenticated, 403 authenticated but not allowed, 404 not found (also used to hide existence of forbidden resources), 409 conflicts (duplicate, version mismatch), 429 rate limited (with `Retry-After`), 500 unexpected, 502/503/504 upstream or availability problems.

## Client-side handling
`fetch` doesn't reject on HTTP errors; check `res.ok` and parse the error body. Wrap API calls in a client that turns non-2xx responses into typed errors, applies timeouts and retries for idempotent requests, and exposes discriminated results to the UI.

## Logging and observability
Log errors once at the boundary with structured context (pino with request IDs), increment error metrics by type and route, and trace requests across services (OpenTelemetry). Distinguish client errors (4xx, usually not alerts) from server errors (5xx, alert on rate).

## Validation errors
Return all field errors at once with paths (`["items", 2, "quantity"]`) so clients can display them next to inputs.

## Interview questions
- How should an API report validation errors?
- Why doesn't `fetch` throw on 500 and how do you handle it?
- 401 vs 403?
