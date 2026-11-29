# Async Programming and Error Handling: Error handling patterns

## Throw Error objects
Always throw `Error` instances (or subclasses) so you get stack traces; throwing strings or plain objects loses them. In `catch`, the variable is `unknown` under strict mode:
```ts
try { await save(); }
catch (err) {
  if (err instanceof ValidationError) return badRequest(err.issues);
  throw err; // don't swallow what you can't handle
}
```

## Custom error classes
```ts
class NotFoundError extends Error {
  constructor(public resource: string, public id: string, options?: ErrorOptions) {
    super(`${resource} ${id} not found`, options);
    this.name = "NotFoundError";
  }
}
```
Use the `cause` option (ES2022) to wrap lower-level errors without losing them: `throw new DbError("query failed", { cause: err })`. Error class hierarchies let middleware map errors to HTTP status codes in one place.

## Expected vs unexpected errors
Expected failures (validation, not found, permission denied, payment declined) are part of the domain: consider returning result types (`{ ok: false, error }`) so callers must handle them. Unexpected errors (bugs, outages) should propagate to a top-level handler that logs, reports (Sentry), and returns a generic 500 without leaking internals.

## Global safety nets
In Node, `process.on("unhandledRejection")` and `process.on("uncaughtException")` should log and exit, letting the process manager restart a clean process; continuing after an uncaught exception risks corrupted state. In browsers, `window.onerror` and `unhandledrejection` events feed error reporting. In React, error boundaries catch render errors.

## AggregateError
`Promise.any` rejects with an `AggregateError` containing all reasons; you can throw it yourself to report several validation failures.

## Interview questions
- Why throw `Error` objects rather than strings?
- How do you preserve the original error when rethrowing?
- Should a Node process keep running after an uncaught exception?
