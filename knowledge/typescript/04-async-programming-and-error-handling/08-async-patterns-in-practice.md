# Async Programming and Error Handling: Practical async patterns

## Promise memoization (deduplication)
Cache the promise, not the value, so concurrent callers share one in-flight request:
```ts
const inflight = new Map<string, Promise<User>>();
function getUser(id: string) {
  let p = inflight.get(id);
  if (!p) {
    p = fetchUser(id).finally(() => inflight.delete(id));
    inflight.set(id, p);
  }
  return p;
}
```
Delete on failure, or rejected promises will be cached forever.

## Mutex for async critical sections
Single-threaded JavaScript can still race across `await` points (two requests read a balance, both deduct). Use database transactions or atomic updates; in-process, a simple promise-chain lock or `async-mutex` serializes access, but it only works within one process.

## Queues and workers
Move slow work (emails, video processing, LLM calls) to a job queue (BullMQ with Redis, SQS, RabbitMQ) and respond with 202. Jobs should be idempotent, retried with backoff, and sent to a dead-letter queue after repeated failures.

## Polling vs push
For long jobs, clients can poll a status endpoint with backoff, or receive updates via server-sent events, WebSockets, or webhooks. SSE is simple for one-way server-to-client updates and works over plain HTTP.

## Batching
Collect calls during one tick and send them together (the DataLoader pattern), which solves N+1 problems in GraphQL resolvers:
```ts
const loader = new DataLoader((ids: readonly string[]) => db.users.findMany({ where: { id: { in: [...ids] } } }));
```

## Sleep and scheduling
`await setTimeout(1000)` from `node:timers/promises`. For recurring jobs, use a scheduler that survives restarts and avoids duplicates across replicas (BullMQ repeatable jobs, cron in Kubernetes), not `setInterval` in every instance.

## Interview questions
- How do you prevent duplicate requests for the same resource?
- Can a Node app have race conditions? Give an example.
- What is DataLoader and what does it solve?
