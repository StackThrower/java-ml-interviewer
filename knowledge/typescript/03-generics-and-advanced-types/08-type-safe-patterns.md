# Generics and Advanced Types: Type-safe patterns for real code

## Result types instead of throwing
```ts
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };
async function loadUser(id: string): Promise<Result<User, "not_found" | "forbidden">> { ... }
```
The caller must handle both branches, and the error cases are listed in the type. Libraries like neverthrow and Effect build on this idea.

## Discriminated state machines
```ts
type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
```
Impossible states (data and error at once, or loading with stale flags) can't be represented. Exhaustive `switch` with `never` keeps rendering code complete.

## Typed event emitter
```ts
type Events = { login: { userId: string }; logout: void };
class Emitter<E extends Record<string, unknown>> {
  on<K extends keyof E>(event: K, fn: (payload: E[K]) => void) { ... }
  emit<K extends keyof E>(event: K, payload: E[K]) { ... }
}
```

## Builder and fluent APIs
Accumulate type information with each call (`.select("id", "name")` narrowing the result type), as Kysely and Drizzle do for SQL queries.

## Exhaustive maps
`const labels: Record<Status, string> = { ... }` fails to compile if a new status is added and not labeled. `satisfies Record<Status, Config>` keeps literal types too.

## Schema-first types
Define a zod (or valibot) schema once and derive types: `type User = z.infer<typeof UserSchema>`. Runtime validation and compile-time types can't drift apart. The same idea powers tRPC (types shared between server and client without code generation) and OpenAPI generators.

## Avoiding over-engineering
Advanced types should make the common path simpler. If a type needs a paragraph of explanation, consider a simpler API or a runtime check.

## Interview questions
- How do you make impossible states unrepresentable?
- How would you share types between a frontend and backend?
- When are complex generics a bad idea?
