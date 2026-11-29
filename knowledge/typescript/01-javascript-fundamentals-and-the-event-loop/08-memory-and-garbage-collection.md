# JavaScript Fundamentals and the Event Loop: Memory management and garbage collection

## How V8 collects garbage
V8 uses reachability from roots (globals, the current stack, active handles) with a generational heap. The young generation (new space) is collected by a fast copying scavenger, since most objects die young. Survivors are promoted to old space, which is collected by a mark-sweep-compact collector that works incrementally and concurrently to keep pauses short (Orinoco).

## Common leaks
- Global variables (accidental globals in sloppy mode, or module-level caches that only grow).
- Unbounded `Map` caches keyed by request data; use an LRU with a size limit.
- Event listeners and subscriptions never removed (`emitter.on` in a per-request function; Node warns at more than 10 listeners per event, `MaxListenersExceededWarning`).
- Timers (`setInterval`) holding closures.
- Closures capturing large objects.
- Detached DOM nodes still referenced from JavaScript.
- Promises that never settle, holding their continuations.

## Weak references
`WeakMap` and `WeakSet` hold keys weakly, so entries disappear when the key object is otherwise unreachable, which is ideal for attaching metadata to objects you don't own. They aren't iterable. `WeakRef` and `FinalizationRegistry` exist, but finalization timing is unpredictable; avoid them for correctness-critical logic.

## Node memory limits
The default old-space size depends on available memory; raise it with `--max-old-space-size=4096` (MB). In containers, set it below the container limit, because buffers and native memory live outside the JS heap (`process.memoryUsage()` shows `heapUsed`, `external` and `rss`).

## Diagnosing
Take heap snapshots (Chrome DevTools, `node --inspect`, `v8.writeHeapSnapshot()`), compare two snapshots over time, and look at retainer paths to see what holds objects. `--heapsnapshot-near-heap-limit` captures a snapshot before an OOM crash.

## Interview questions
- How can a Node service leak memory?
- When would you use a `WeakMap`?
- Why can RSS be much higher than `heapUsed`?
