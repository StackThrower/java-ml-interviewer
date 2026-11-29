# Node.js Backend Development: Node.js architecture and when to use it

## Architecture
Node.js combines the V8 JavaScript engine with libuv, which provides the event loop, non-blocking network I/O via OS mechanisms (epoll, kqueue, IOCP) and a thread pool for file system, DNS and crypto work. Application JavaScript runs on one main thread, so one process handles many concurrent connections without a thread per request.

## Strengths
- I/O-heavy services: APIs, gateways, BFFs (backend for frontend), real-time apps (WebSockets), proxies, and streaming.
- One language and shared types across frontend and backend.
- A huge package ecosystem and fast startup, which suits serverless.

## Weaknesses
CPU-heavy work (image processing, big JSON transformations, encryption loops, ML inference in JS) blocks the event loop and every request on that process. Mitigate with `worker_threads`, separate services in more suitable languages, or native addons and WASM.

## Scaling across cores
A single Node process uses one core for JavaScript. Scale with several processes: the `cluster` module or PM2 locally, but in containers the usual approach is one process per container with horizontal scaling by the orchestrator. Keep processes stateless (sessions in Redis, files in object storage).

## Runtimes
Node.js (LTS releases every October in even-numbered versions), Deno (secure by default, built-in TypeScript and tooling, npm compatibility) and Bun (fast startup, bundler and test runner built in, high Node compatibility). Modern Node includes a built-in test runner (`node:test`), `fetch`, a watch mode, `.env` loading (`--env-file`), a permission model, and type stripping for running `.ts` directly.

## Interview questions
- Why can Node handle thousands of connections on one thread?
- What kind of workload is a poor fit for Node?
- How do you use all CPU cores with Node?
