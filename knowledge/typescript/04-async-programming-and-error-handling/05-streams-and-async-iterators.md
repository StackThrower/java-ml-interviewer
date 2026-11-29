# Async Programming and Error Handling: Async iterators and streams

## Async iterators
`for await (const chunk of source)` consumes any object with `[Symbol.asyncIterator]`. Async generators produce them:
```ts
async function* paginate<T>(url: string): AsyncGenerator<T> {
  let next: string | null = url;
  while (next) {
    const res = await fetch(next);
    const page: { items: T[]; next: string | null } = await res.json();
    yield* page.items;
    next = page.next;
  }
}
for await (const user of paginate<User>("/api/users")) { ... }
```
Consumers pull items, so the producer naturally waits (backpressure). Breaking out of the loop calls the generator's `return()`, running `finally` blocks for cleanup.

## Node streams
Readable, Writable, Duplex and Transform streams process data incrementally with backpressure (`write()` returns false when the buffer exceeds `highWaterMark`; wait for `drain`). Readable streams are async iterable. Use `stream/promises` `pipeline(src, transform, dest)`, which propagates errors and destroys all streams on failure; manual `.pipe()` chains leak resources on errors.
```ts
await pipeline(fs.createReadStream("big.csv"), parseCsv(), toJsonLines(), fs.createWriteStream("out.jsonl"));
```

## Web Streams
`ReadableStream`, `WritableStream` and `TransformStream` are the standard API used by `fetch` bodies, Deno, Bun, Cloudflare Workers and Node 18+. `response.body.pipeThrough(new TextDecoderStream())` decodes text chunks. `Readable.fromWeb` / `toWeb` convert between Node and Web streams.

## Use cases
Large file processing with constant memory, CSV or JSON-lines imports, proxying uploads, server-sent events, and streaming LLM tokens to clients as they arrive.

## Pitfalls
Reading an entire large body with `await res.text()` defeats streaming; unhandled `error` events crash the process; forgetting backpressure fills memory.

## Interview questions
- How would you import a 5 GB CSV in Node without running out of memory?
- What is backpressure?
- Why prefer `pipeline` over `.pipe()`?
