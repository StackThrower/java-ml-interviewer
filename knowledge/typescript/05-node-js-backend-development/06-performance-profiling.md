# Node.js Backend Development: Performance and profiling

## Find the bottleneck
Measure first: p50/p95/p99 latency, throughput, event loop delay (`perf_hooks.monitorEventLoopDelay`), CPU, memory, and garbage collection. Most API latency comes from databases and downstream calls; check traces (OpenTelemetry) before micro-optimizing JavaScript.

## Event loop blocking
Symptoms: all endpoints slow down together and event loop lag spikes. Common culprits: `JSON.parse` / `JSON.stringify` on large payloads, synchronous APIs (`fs.readFileSync`, `crypto.pbkdf2Sync`, `zlib` sync), heavy regexes, big array sorts, and template rendering. Fixes: stream large data, move CPU work to `worker_threads` (pool with Piscina), paginate, and cache results.

## Profiling tools
`node --cpu-prof` writes `.cpuprofile` files for Chrome DevTools; `node --inspect` attaches DevTools live; `0x` and Clinic.js (Doctor, Flame, Bubbleprof) produce flame graphs and diagnoses; `--heap-prof` and heap snapshots investigate memory. Load-test with autocannon, k6 or wrk to reproduce.

## Common optimizations
- Reuse connections: HTTP keep-alive agents (undici, which backs global `fetch`), database pools.
- Avoid N+1 queries; batch with DataLoader.
- Cache: in-memory LRU for small hot data, Redis for shared caches, HTTP caching headers and CDNs.
- Compress responses at the proxy or CDN rather than in Node.
- Use fast serialization (Fastify's schema-based serializer).
- Keep hot functions monomorphic (consistent object shapes help V8's inline caches).

## Memory
Watch `heapUsed` versus `rss`, set `--max-old-space-size` below the container limit, and look for unbounded caches, listener leaks and huge buffered bodies.

## Scaling
Run multiple processes or replicas, keep them stateless, autoscale on CPU or request rate, and put a reverse proxy or load balancer in front for TLS, compression and static files.

## Interview questions
- All endpoints became slow at once. What do you check?
- How do you profile a Node service in production?
- How do you run CPU-heavy work without blocking requests?
