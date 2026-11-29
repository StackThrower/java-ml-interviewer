# Async Programming and Error Handling: Cancellation with AbortController

## Why cancellation
Promises can't be cancelled themselves. Without cancellation, abandoned work (a user navigated away, a request timed out, a newer search replaced an older one) keeps consuming network, CPU and database resources, and stale results can overwrite fresh ones.

## AbortController and AbortSignal
```ts
const controller = new AbortController();
const res = await fetch(url, { signal: controller.signal });
controller.abort(); // the fetch rejects with an AbortError (DOMException name "AbortError")
```
`AbortSignal.timeout(5000)` creates a signal that aborts after a delay; `AbortSignal.any([userSignal, AbortSignal.timeout(5000)])` combines signals. Many APIs accept signals: `fetch`, Node's `fs/promises`, `stream.pipeline`, `events.once`, `setTimeout` from `timers/promises`, `addEventListener` (removing the listener on abort), and most modern libraries.

## Supporting signals in your code
```ts
async function processAll(items: Item[], signal?: AbortSignal) {
  for (const item of items) {
    signal?.throwIfAborted();
    await handle(item, { signal });
  }
}
```
Pass the signal down to every cancellable call, check `signal.aborted` between steps, and listen for `abort` events to clean up resources.

## Race conditions in UIs
Typing in a search box fires several requests; responses can arrive out of order. Abort the previous request when a new one starts (or ignore stale responses by comparing request IDs). In React effects, abort in the cleanup function. Data libraries (TanStack Query) pass signals to query functions automatically.

## Server side
When a client disconnects, abort downstream work: in Node, listen to `req.on("close")` or use the framework's request signal (Fetch-API-based frameworks expose `request.signal`).

## Distinguishing aborts
Check `err.name === "AbortError"` (or `"TimeoutError"` for `AbortSignal.timeout`) to avoid logging cancellations as failures.

## Interview questions
- How do you cancel a `fetch` request?
- How would you avoid stale search results?
- How do you add a timeout to any async operation?
