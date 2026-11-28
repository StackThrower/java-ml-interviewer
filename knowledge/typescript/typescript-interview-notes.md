# TypeScript Developer interview notes

## JavaScript Fundamentals and the Event Loop

### Event loop, microtasks and macrotasks
JavaScript runs on one thread with a call stack. When it is empty, the event loop runs all queued microtasks (promise callbacks, `queueMicrotask`) and then one macrotask (`setTimeout`, I/O, UI events). So `Promise.resolve().then(a)` runs before `setTimeout(b, 0)`. Long synchronous work blocks rendering and every other request in Node. Strong answers can predict log order and know that Node adds phases (timers, poll, check for `setImmediate`) and `process.nextTick`, which runs before other microtasks.

### Scope, closures and hoisting
`let` and `const` are block-scoped and sit in the temporal dead zone until declared; `var` is function-scoped and hoisted as `undefined`. A closure keeps references to outer variables, which powers callbacks and module privacy but can leak memory if a long-lived listener holds large objects. The classic `for (var i...)` with `setTimeout` prints the final value; `let` creates a new binding per iteration.

### this, prototypes and classes
`this` depends on how a function is called: method call, plain call (`undefined` in strict mode), `new`, or `call` / `apply` / `bind`. Arrow functions capture `this` lexically, which is why they're used for callbacks. Classes are syntax over prototype chains. Property lookup walks the prototype chain.

### Equality, types and copying
`===` has no coercion; `==` coerces and is best avoided (`== null` matching null and undefined is the one common exception). Objects compare by reference. Spread and `Object.assign` make shallow copies; `structuredClone` makes deep ones. `NaN !== NaN` (use `Number.isNaN`), and `0.1 + 0.2 !== 0.3` because numbers are IEEE 754 doubles.

### Follow-up questions
- What order do these log: `setTimeout`, `Promise.then`, and synchronous `console.log`?
- Why does a method lose `this` when you pass it as a callback, and how do you fix it?
- How can a closure cause a memory leak in a long-running Node service?

## TypeScript Type System Basics

### Structural typing
TypeScript compares types by shape, not by name: any object with the required properties is assignable. Excess property checks only apply to fresh object literals. Types are erased at compile time, so there are no runtime type checks unless you write them (or use a validator such as zod).

### interface vs type
Both describe object shapes. Interfaces can be extended and merged by redeclaration (declaration merging), which is useful for augmenting libraries. Type aliases can express unions, intersections, tuples, mapped and conditional types. A reasonable rule: interfaces for public object contracts, types for everything else; consistency matters more than the choice.

### any, unknown, never
`any` turns off checking and spreads silently. `unknown` is the safe top type: you must narrow it before use, so it's right for `JSON.parse` results and `catch` variables. `never` is the empty type: functions that throw, impossible branches, and exhaustiveness checks (`const x: never = value` in a `default` case).

### Narrowing and type guards
Control-flow analysis narrows with `typeof`, `instanceof`, `in`, equality checks and truthiness. Discriminated unions (a shared literal field such as `kind`) give exhaustive `switch` statements. User-defined guards (`value is Foo`) and assertion functions (`asserts value is Foo`) move runtime checks into the type system. `as` casts are unchecked and should be rare.

### strict mode
`strict: true` enables `strictNullChecks`, `noImplicitAny` and more. `noUncheckedIndexedAccess` makes `arr[i]` possibly `undefined`. Strong answers treat `!` (non-null assertion) and `as` as code smells to justify.

### Follow-up questions
- Why is `unknown` safer than `any` for data from an API?
- How do you make a `switch` over a union fail to compile when a new case is added?
- What is the difference between `readonly` and `as const`?

## Generics and Advanced Types

### Generics
Generics keep the relationship between inputs and outputs: `function first<T>(xs: T[]): T | undefined`. Constraints (`T extends { id: string }`) let you use properties. `keyof` and indexed access (`T[K]`) type property lookups safely: `function get<T, K extends keyof T>(o: T, k: K): T[K]`. Good answers avoid generics that are used only once, since they add noise without safety.

### Utility types
`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters`, `Awaited`. Knowing how they are built (mapped and conditional types) shows deeper understanding.

### Mapped and conditional types
Mapped types transform each property: `{ [K in keyof T]?: T[K] }`, with `-readonly` / `-?` modifiers and key remapping via `as`. Conditional types (`T extends U ? X : Y`) distribute over unions; `infer` extracts parts of a type, for example the resolved type of a promise. Template literal types build string types such as `` `on${Capitalize<E>}` ``.

### Variance, satisfies and branding
Function parameters are checked contravariantly under `strictFunctionTypes` (methods are bivariant). `satisfies` checks a value against a type without widening it, so you keep literal types. Branded types (`string & { __brand: "UserId" }`) stop mixing up IDs that share a primitive type.

### Follow-up questions
- Implement `DeepPartial<T>` out loud.
- When would you use `satisfies` instead of a type annotation?
- How would you type a function that returns a different type depending on its argument?

## Async Programming and Error Handling

### Promises and async/await
A promise is pending, then fulfilled or rejected, exactly once. `async` functions always return a promise; `await` unwraps it. Sequential `await` in a loop is slow when the calls are independent: start them all and use `Promise.all`. `Promise.allSettled` collects every result, `Promise.race` and `Promise.any` return the first. Returning a promise from `.then` chains it.

### Error handling
`try/catch` around `await` catches rejections. A promise nobody awaits can become an unhandled rejection, which crashes Node by default. In TypeScript, the `catch` variable is `unknown`, so narrow it (`err instanceof Error`) before reading `.message`. Some teams model expected failures as values (a `Result` type or discriminated union) and reserve exceptions for bugs.

### Cancellation, timeouts and concurrency limits
`AbortController` / `AbortSignal` cancel `fetch` and many Node APIs; `AbortSignal.timeout(ms)` adds deadlines. Promises themselves can't be cancelled. To limit concurrency, use a small pool or a library such as `p-limit` instead of firing thousands of requests with `Promise.all`. Retries need exponential backoff with jitter and should only cover idempotent operations.

### Follow-up questions
- What is wrong with `items.forEach(async (item) => await save(item))`?
- How would you add a 5-second timeout to a fetch call?
- What happens to the other promises when one in `Promise.all` rejects?

## Node.js Backend Development

### Node runtime model
One JavaScript thread plus libuv's thread pool for file system, DNS and crypto work. It is great for I/O-heavy services and bad for CPU-heavy work on the main thread; move that to `worker_threads`, a separate service, or a queue. Use streams and backpressure (`pipeline`) for large payloads instead of buffering everything in memory.

### Building APIs
Express, Fastify or NestJS. Validate input at the boundary (zod, class-validator) and derive types from the schema so runtime and compile-time types agree. Use middleware for auth, logging and error handling, with a central error handler that maps errors to status codes and never leaks stack traces. Configuration comes from environment variables and is validated at startup.

### Data access
ORMs and query builders such as Prisma, Drizzle, TypeORM or Kysely. Use a connection pool, parameterized queries (never string concatenation, to prevent SQL injection), transactions for multi-step writes, and watch for N+1 queries in loops.

### Modules, tooling and production
ES modules versus CommonJS and the `"type": "module"` field; `tsconfig` settings (`module`, `moduleResolution`, `target`, `strict`); build with `tsc`, esbuild or tsx. In production: graceful shutdown on `SIGTERM`, health checks, structured logging, metrics and tracing (OpenTelemetry), running multiple instances behind a load balancer, and profiling event-loop lag.

### Follow-up questions
- Your Node API's latency spikes when one endpoint resizes images. Why, and how do you fix it?
- How do you keep request validation and TypeScript types in sync?
- What should happen when the process receives `SIGTERM`?

## React with TypeScript

### Components and props
Type props with an interface or type; use `React.ReactNode` for children, `React.ComponentProps<"button">` to extend native props, and discriminated unions for components with mutually exclusive modes. Generic components (`<Select<T>>`) keep item types. Event handlers use types like `React.ChangeEvent<HTMLInputElement>`.

### Hooks and rendering
`useState` with a type parameter when the initial value is `null`. `useEffect` is for synchronizing with external systems, not for computing derived state, and it needs correct dependencies and a cleanup function. `useMemo` / `useCallback` / `React.memo` only help when referential stability actually avoids work. Keys must be stable and unique, not array indexes for reorderable lists. A re-render happens when state, props or context change.

### State management and data fetching
Keep state local and lift it only when needed. Context suits rarely changing values; for frequently changing global state use a store (Zustand, Redux Toolkit). Server state belongs in a fetching library (TanStack Query, SWR) that handles caching, deduplication, retries and race conditions. Strong answers know the stale-response race in a naive `useEffect` fetch and how to cancel it.

### Performance and architecture
Code splitting with `lazy` and `Suspense`, virtualization for long lists, avoiding giant contexts that re-render everything, and measuring with the React Profiler before optimizing. Server components and SSR frameworks (Next.js) move data fetching to the server and reduce shipped JavaScript.

### Follow-up questions
- Why does this component re-render on every keystroke, and how would you find out?
- How do you type a component that renders either a link or a button?
- What bug happens when a fetch in `useEffect` resolves after the component's props changed?
