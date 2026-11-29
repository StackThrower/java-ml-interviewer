# JavaScript Fundamentals and the Event Loop: Node.js event loop phases

## libuv phases
Node's event loop (implemented by libuv) cycles through phases, each with its own callback queue:
1. **timers:** expired `setTimeout` / `setInterval` callbacks.
2. **pending callbacks:** some deferred system callbacks (such as TCP errors).
3. **idle/prepare:** internal.
4. **poll:** retrieve new I/O events and run their callbacks; the loop may block here waiting for I/O when nothing else is scheduled.
5. **check:** `setImmediate` callbacks.
6. **close callbacks:** `socket.on("close")` and similar.

## process.nextTick and microtasks
`process.nextTick` callbacks run before promise microtasks, and both run after each callback completes (since Node 11, between individual timers and immediates too, matching browsers). Recursive `nextTick` starves I/O, so prefer `queueMicrotask` or `setImmediate` in most code.

## setImmediate vs setTimeout(0)
Inside an I/O callback, `setImmediate` always fires before `setTimeout(fn, 0)`, because the check phase follows the poll phase. In the main module, their order is non-deterministic (it depends on process performance when the loop starts).

## The thread pool
libuv uses a thread pool (default 4 threads, `UV_THREADPOOL_SIZE`) for work without non-blocking OS APIs: file system operations, `dns.lookup`, `crypto.pbkdf2`/`scrypt`, and zlib. Network I/O uses OS async mechanisms (epoll, kqueue, IOCP) and doesn't consume pool threads. Saturating the pool (many concurrent `fs` or bcrypt calls) adds latency to unrelated file operations.

## Monitoring
`perf_hooks.monitorEventLoopDelay()` measures event loop lag; sustained lag means blocking work. `--cpu-prof` or Clinic.js finds the culprit.

## Interview questions
- `process.nextTick` vs `setImmediate` vs `Promise.then`: in what order do they run?
- Which operations use the libuv thread pool?
- How would you detect event loop blocking in production?
