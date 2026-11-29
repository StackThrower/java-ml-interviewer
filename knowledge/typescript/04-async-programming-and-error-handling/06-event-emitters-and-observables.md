# Async Programming and Error Handling: Event emitters, callbacks and observables

## Callbacks
Node's original style: `fs.readFile(path, (err, data) => ...)` with error-first callbacks. Nesting leads to "callback hell", and error handling must be repeated at every level. `util.promisify` converts error-first callback functions to promises; most Node APIs also have promise versions (`fs/promises`, `timers/promises`, `stream/promises`).

## EventEmitter
Emits named events to listeners: `emitter.on("data", fn)`, `once`, `off`, `emit`. Listeners run synchronously in registration order when `emit` is called. Important details:
- An `error` event without a listener throws and can crash the process.
- Async listeners' rejections aren't handled by the emitter (Node's `captureRejections` option can route them to `error`).
- Forgetting to remove listeners leaks memory; Node warns after 10 listeners per event (`setMaxListeners` changes the limit).
- `events.once(emitter, "ready")` returns a promise; `events.on(emitter, "data")` returns an async iterator.
`EventTarget` is the web-standard equivalent (also in Node).

## Typed emitters
Map event names to payload types (`{ login: [userId: string]; error: [Error] }`) and constrain `on` and `emit` with generics; Node's `EventEmitter` typings accept such a type map in recent `@types/node`.

## Observables (RxJS)
Observables are lazy, cancellable streams of zero or more values over time with operators (`map`, `filter`, `debounceTime`, `switchMap`, `mergeMap`, `retry`, `takeUntil`). Unlike promises, they can emit many values, don't run until subscribed, and are cancelled by unsubscribing. `switchMap` cancels the previous inner request when a new value arrives, which is ideal for type-ahead search. Angular uses RxJS heavily; elsewhere, async iterators and signals often suffice.

## Choosing
A single result → promise. A sequence you pull → async iterator. Push-based events with multiple subscribers → EventEmitter or EventTarget. Complex event composition with cancellation and timing → RxJS.

## Interview questions
- What happens when an EventEmitter emits `error` with no listener?
- Promise vs Observable?
- How would you convert a callback API to promises?
