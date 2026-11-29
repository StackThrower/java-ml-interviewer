# JavaScript Fundamentals and the Event Loop: Promises in depth

## States
A promise is pending, then settles once as fulfilled (with a value) or rejected (with a reason). Settlement is permanent. `then(onFulfilled, onRejected)` returns a new promise resolved with the handler's return value, which enables chaining; returning a promise from a handler adopts its state (flattening).

## Creating
```js
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
```
The executor runs synchronously; throwing inside it rejects the promise. `Promise.resolve(v)` and `Promise.reject(e)` create settled promises. `Promise.withResolvers()` (ES2024) returns `{ promise, resolve, reject }` for cases where resolution happens elsewhere. Avoid the "explicit construction anti-pattern" of wrapping an existing promise in `new Promise`.

## Combinators
- `Promise.all(ps)`: all fulfilled → array of values in order; rejects on the first rejection (others keep running, their results ignored).
- `Promise.allSettled(ps)`: waits for all and returns `{status, value | reason}` for each; good for batch jobs that tolerate partial failure.
- `Promise.race(ps)`: settles like the first to settle; used for timeouts.
- `Promise.any(ps)`: first fulfillment; rejects with an `AggregateError` only if all reject.

## Error handling
A rejection propagates down the chain until a `catch` handles it. `finally` runs on either outcome without changing the value (unless it throws). Unhandled rejections trigger `unhandledrejection` in browsers and crash Node processes by default since Node 15. Always return or await promises inside handlers, otherwise errors escape the chain.

## Promises are eager
Creating a promise starts the work immediately; it can't be cancelled. Use `AbortController` signals with APIs like `fetch` to cancel the underlying operation.

## Interview questions
- `Promise.all` vs `allSettled` vs `any`?
- What happens to an unhandled rejection in Node?
- Implement `promiseWithTimeout(p, ms)`.
