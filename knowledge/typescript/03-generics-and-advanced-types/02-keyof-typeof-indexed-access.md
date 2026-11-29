# Generics and Advanced Types: keyof, typeof and indexed access types

## keyof
`keyof T` is the union of T's property names: `keyof { id: number; name: string }` is `"id" | "name"`. With an index signature it includes `string` (and `number`, because numeric keys are converted to strings). Combine with generics to constrain keys.

## typeof in type positions
`typeof value` gets the type of a runtime value, letting types follow code:
```ts
const config = { retries: 3, endpoints: { api: "/api", auth: "/auth" } } as const;
type Config = typeof config;
type Endpoint = keyof typeof config.endpoints; // "api" | "auth"
```
`ReturnType<typeof createStore>` types a factory's output without writing it twice.

## Indexed access types
`T[K]` looks up a property type: `User["address"]["city"]`. With a union of keys, you get a union of their types: `User["id" | "name"]`. `T[number]` gets the element type of an array or tuple: `(typeof ROLES)[number]`.

## Combining them
```ts
const handlers = {
  click: (e: MouseEvent) => {},
  key: (e: KeyboardEvent) => {},
};
type EventName = keyof typeof handlers;
type HandlerArg<E extends EventName> = Parameters<(typeof handlers)[E]>[0];
```
This derives types from a single runtime object, so adding a handler updates every type automatically.

## Lookup safety
`obj[key]` with `key: string` on a typed object errors (implicit `any`) unless the object has an index signature. Narrow keys to `keyof T`, or use a `Record` or `Map` for truly dynamic lookups.

## Interview questions
- How do you derive a union type from a constant object?
- What does `T[number]` mean?
- Why is `keyof` of an index-signature type `string | number`?
