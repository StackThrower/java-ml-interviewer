# TypeScript Type System Basics: any, unknown, never and void

## any
Disables type checking for a value and anything derived from it: properties, calls and assignments all pass. It spreads silently (`const x = anyValue.foo` is `any` too). Sources of accidental `any`: untyped libraries, `JSON.parse`, missing annotations without `noImplicitAny`. Lint with `@typescript-eslint/no-explicit-any` and `no-unsafe-*` rules.

## unknown
The type-safe top type: anything can be assigned to it, but you can't use it until you narrow it.
```ts
function parse(raw: string): User {
  const data: unknown = JSON.parse(raw);
  return UserSchema.parse(data); // validate before use
}
```
`catch (e)` variables are `unknown` under `useUnknownInCatchVariables` (part of `strict`), so check `e instanceof Error` before reading `e.message`.

## never
The bottom type with no values. It appears as the return type of functions that always throw or loop forever, in impossible branches after narrowing, and in filtering conditional types (`T extends X ? never : T`). Exhaustiveness checking:
```ts
function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.size ** 2;
    default: { const _exhaustive: never = s; throw new Error("unreachable"); }
  }
}
```
Adding a new variant to `Shape` turns the `default` branch into a compile error.

## void and undefined
`void` means "the return value isn't meaningful". A function type returning `void` can be assigned a function that returns something (so `arr.forEach(x => list.push(x))` type-checks). `undefined` is an actual value type. Use `void` for callbacks and `undefined` when you explicitly return nothing that callers may check.

## object vs Object vs {}
`object` means any non-primitive. `{}` means any non-nullish value (including strings and numbers). Avoid `Object` and `{}` as types; prefer specific shapes, `Record<string, unknown>` or `object`.

## Interview questions
- Why prefer `unknown` over `any` for parsed JSON?
- How do you use `never` for exhaustiveness checks?
- What does `{}` mean as a type?
