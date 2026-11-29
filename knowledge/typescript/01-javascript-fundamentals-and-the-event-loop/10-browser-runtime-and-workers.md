# JavaScript Fundamentals and the Event Loop: Rendering, workers and runtime performance

## Rendering pipeline
In the browser, the main thread runs JavaScript, style calculation, layout, paint and compositing. A frame at 60 Hz has about 16 ms; long tasks (over 50 ms) cause jank and poor Interaction to Next Paint (INP). Reading layout properties (`offsetHeight`) after writing styles forces synchronous layout (layout thrashing); batch reads, then writes. Animating `transform` and `opacity` can run on the compositor without layout.

## Scheduling
`requestAnimationFrame` runs before the next paint (visual updates); `requestIdleCallback` runs during idle time; `scheduler.postTask` and `scheduler.yield()` prioritize and break up work in supporting browsers.

## Web Workers
Workers run scripts on separate threads with their own event loop and no DOM access. Communicate with `postMessage` (structured clone, which copies data), transfer ownership of `ArrayBuffer`s to avoid copies, or share memory with `SharedArrayBuffer` and `Atomics` (requires cross-origin isolation headers). Uses: parsing large files, image processing, crypto, search indexing. Libraries like Comlink make worker APIs feel like async calls. Service Workers are a different thing: network proxies for offline caching and push.

## Node worker_threads
For CPU-bound work in Node (image resizing, heavy JSON transformation, hashing), `worker_threads` run JavaScript in parallel within one process; use a pool (Piscina) instead of creating a worker per task. For I/O, workers are unnecessary since Node's async I/O already scales.

## Debouncing and throttling
Debounce (run after the input stops for N ms, like search-as-you-type) and throttle (run at most once per N ms, like scroll handlers) limit expensive handlers.

## Measuring
Chrome DevTools Performance panel, Lighthouse, the `PerformanceObserver` API for long tasks, and Core Web Vitals (LCP, INP, CLS) from real users.

## Interview questions
- How would you keep the UI responsive while processing a 100 MB file?
- Debounce vs throttle?
- What causes layout thrashing?
