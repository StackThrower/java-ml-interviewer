# Async Programming and Error Handling: Unhandled rejections and process-level errors

## Floating promises
A promise created without `await`, `return` or `.catch` is "floating". If it rejects, nobody handles the error:
```ts
app.post("/order", (req, res) => {
  saveOrder(req.body); // floating: errors are lost, and the response doesn't wait
  res.sendStatus(201);
});
```
Lint with `@typescript-eslint/no-floating-promises`. For intentional fire-and-forget, attach a `.catch(logError)` explicitly or use `void` with a comment.

## Node behavior
Since Node 15, an unhandled rejection crashes the process by default (`--unhandled-rejections=throw`). Handlers:
```ts
process.on("unhandledRejection", (reason) => { logger.fatal({ reason }, "unhandled rejection"); process.exit(1); });
process.on("uncaughtException", (err) => { logger.fatal({ err }, "uncaught exception"); process.exit(1); });
```
Log, flush, and exit; let the orchestrator (Kubernetes, systemd, PM2) restart the process. Trying to continue after an uncaught exception risks inconsistent state.

## Express and async handlers
Express 4 doesn't catch rejected promises from async route handlers, so the request hangs and the rejection is unhandled; wrap handlers or use `express-async-errors`. Express 5 forwards rejected promises to the error middleware automatically. Fastify, Koa, Hono and NestJS handle async errors natively.

## Graceful shutdown
On `SIGTERM`: stop accepting new connections (`server.close()`), fail readiness checks, finish in-flight requests with a deadline, close database pools and message consumers, then exit. Containers send SIGTERM then SIGKILL after a grace period (30 s in Kubernetes by default).

## Error reporting
Send errors with context (request ID, user ID, release version) to Sentry or similar; use source maps so stack traces point to TypeScript lines (`--enable-source-maps` in Node).

## Interview questions
- What happens to a rejected promise nobody awaits in Node 20?
- Why exit after an uncaught exception?
- How do you handle async errors in Express 4?
