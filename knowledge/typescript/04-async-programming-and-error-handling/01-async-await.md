# Async Programming and Error Handling: async/await fundamentals

## What async/await does
An `async` function always returns a promise. `await` pauses the function until the awaited promise settles, then resumes it in a later microtask, returning the fulfilled value or throwing the rejection reason. Code reads sequentially, and `try`/`catch` works for async errors.
```ts
async function getUserOrders(id: string): Promise<Order[]> {
  const user = await api.getUser(id);
  return api.getOrders(user.accountId);
}
```

## Sequential vs parallel
```ts
const a = await fetchA(); const b = await fetchB();          // sequential: time = A + B
const [a, b] = await Promise.all([fetchA(), fetchB()]);      // parallel: time = max(A, B)
```
Accidentally sequential awaits are the most common async performance bug. Start independent work first, then await.

## Loops
`for (const id of ids) await process(id)` runs one at a time, which is right when order matters or to limit load. `await Promise.all(ids.map(process))` runs all at once, which can overload downstream services, so bound concurrency (p-limit, p-map with `concurrency`) for large lists. `forEach(async ...)` doesn't wait for anything and loses errors; use `for...of` or `map` with `Promise.all`.

## Return vs return await
Inside `try`/`catch`, `return await p` lets the `catch` handle rejections; `return p` passes the promise through, bypassing the catch. Outside try blocks, the difference is only the stack trace (`return await` keeps the function in async stack traces).

## Top-level await
Allowed in ES modules. It blocks the evaluation of the importing modules until it resolves, which is good for loading configuration but can slow startup.

## Typing
Annotate async return types as `Promise<T>`. `Awaited<T>` unwraps promise types. Enable `@typescript-eslint/no-floating-promises` and `no-misused-promises` to catch unawaited promises and async callbacks passed where a sync function is expected.

## Interview questions
- How would you speed up two independent awaits?
- Why doesn't `array.forEach(async ...)` work as expected?
- When does `return await` matter?
