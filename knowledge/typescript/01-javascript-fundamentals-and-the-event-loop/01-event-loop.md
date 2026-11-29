# JavaScript Fundamentals and the Event Loop: How the event loop works

## One thread, many tasks
JavaScript executes on a single thread with one call stack. Asynchronous APIs (timers, network, file I/O, DOM events) are handled by the host (the browser or Node's libuv), which queues callbacks when work completes. The event loop runs a callback only when the call stack is empty.

## Macrotasks and microtasks
After each macrotask (a `setTimeout` callback, an I/O callback, a UI event, a `MessageChannel` message), the engine drains the entire microtask queue: promise reactions (`then`, `catch`, `finally`, code after `await`), `queueMicrotask`, and `MutationObserver` callbacks. Only then does the next macrotask run, and in browsers rendering can happen between macrotasks.
```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
queueMicrotask(() => console.log(4));
console.log(5);
// 1 5 3 4 2
```

## Starvation
Because microtasks drain completely, a microtask that keeps scheduling microtasks blocks timers, I/O and rendering forever. Long synchronous loops block everything, too: in a browser the UI freezes; in Node every request on that process waits.

## Timers aren't precise
`setTimeout(fn, 0)` means "at least 0 ms, after the current task and microtasks". Browsers clamp nested timers to 4 ms and throttle timers in background tabs. Use `requestAnimationFrame` for visual updates.

## Breaking up long work
Split CPU work into chunks yielding between them (`await new Promise(r => setTimeout(r))` or `scheduler.yield()` in modern browsers), move it to Web Workers or Node `worker_threads`, or stream processing.

## Interview questions
- Predict the output order of mixed `setTimeout`, promises and sync logs.
- Why doesn't `setTimeout(fn, 0)` run immediately?
- How can promises starve the event loop?
