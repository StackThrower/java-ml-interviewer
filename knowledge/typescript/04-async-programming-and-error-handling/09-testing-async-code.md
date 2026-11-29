# Async Programming and Error Handling: Testing asynchronous code

## Awaiting in tests
Return or await promises in tests; otherwise the test finishes before assertions run and passes falsely. With Vitest or Jest:
```ts
it("rejects unknown users", async () => {
  await expect(service.getUser("nope")).rejects.toThrow(NotFoundError);
});
```
Forgetting the `await` before `expect(...).rejects` is a common silent bug; lint rules (`vitest/valid-expect`, `jest/valid-expect`) catch it.

## Fake timers
`vi.useFakeTimers()` / `jest.useFakeTimers()` control `setTimeout`, `setInterval` and `Date`. Advance with `vi.advanceTimersByTime(1000)` or the async variants (`advanceTimersByTimeAsync`) when promises are chained between timers, so microtasks get flushed. Test retry and backoff logic and debounces this way without real waiting. Restore real timers after each test.

## Mocking async dependencies
`vi.fn().mockResolvedValue(user)` and `mockRejectedValueOnce(new Error("boom"))`. For HTTP, Mock Service Worker (MSW) intercepts `fetch` at the network level in both Node and browsers, so you test real request code. For databases, prefer real instances in containers for integration tests.

## Testing concurrency and ordering
Use deferred promises (`Promise.withResolvers()`) to control when mocked operations resolve, letting you test race conditions such as "an older response arrives after a newer one" or "a second call reuses the in-flight promise".

## Testing streams and events
Collect async iterator output into an array (`Array.fromAsync(iter)`, ES2024) or use `events.once` to await events. Assert cleanup happens on abort.

## Flakiness sources
Real timers and network, shared state between tests, unawaited promises leaking into later tests, and ordering assumptions about `Promise.all` side effects. Use `--sequence.shuffle` to detect order dependence.

## Interview questions
- How do you test a function that retries after 5 seconds?
- Why might a test pass even though the assertion would fail?
- How do you mock `fetch` in Node tests?
