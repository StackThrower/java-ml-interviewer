# Async Programming and Error Handling: Concurrency limits, retries and timeouts

## Bounded concurrency
`Promise.all` over 10,000 items starts 10,000 operations at once, exhausting sockets, hitting rate limits, and spiking memory. Limit in-flight work:
```ts
async function mapLimit<T, R>(items: T[], limit: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (next < items.length) { const i = next++; results[i] = await fn(items[i]); }
  });
  await Promise.all(workers);
  return results;
}
```
Libraries: p-limit, p-map, p-queue (also with rate limits per interval). `i = next++` is safe without locks because JavaScript runs on one thread.

## Timeouts
Wrap calls with `AbortSignal.timeout(ms)` when the API supports signals, so the underlying work stops. `Promise.race([p, timeoutPromise])` only stops waiting; the operation continues in the background. Clear timers once the race settles to avoid keeping the process alive.

## Retries
Retry only transient failures (network errors, 429, 502, 503, 504) and only idempotent operations, or use idempotency keys for writes. Use exponential backoff with jitter (`base * 2^attempt * random`), cap the number of attempts and the total time, and respect `Retry-After` headers. Retrying everything blindly amplifies outages (retry storms).

## Circuit breakers
After repeated failures, stop calling a dependency for a cool-down period and fail fast, then probe with a few requests (half-open state). Libraries: opossum, cockatiel (which also offers retry, timeout and bulkhead policies).

## Debounce and deduplication
Coalesce identical concurrent requests (a shared in-flight promise per key) to avoid stampedes when a cache entry expires. Debounce user input before triggering requests.

## Interview questions
- Process 50,000 URLs with at most 10 concurrent requests.
- Why must retries use jitter?
- Does `Promise.race` cancel the losing promise?
