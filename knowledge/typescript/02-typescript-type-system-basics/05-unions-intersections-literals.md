# TypeScript Type System Basics: Unions, intersections and literal types

## Unions
`A | B` means a value of either type. You can only use members common to all variants until you narrow. Unions of literals model fixed choices: `type Method = "GET" | "POST" | "PUT"`. They're usually preferred over enums because they emit no JavaScript and work naturally with strings from JSON.

## Intersections
`A & B` combines types: the value must satisfy both, which is useful for mixing in capabilities (`Timestamped & Entity`). Intersections of incompatible primitives become `never`.

## Literal types and widening
`let m = "GET"` widens to `string`; `const m = "GET"` stays `"GET"`. Object properties widen too: `{ method: "GET" }` has `method: string`. Fix with `as const`, which makes literals readonly and narrow:
```ts
const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number]; // "admin" | "editor" | "viewer"
```
This pattern derives a union type from a runtime array, keeping one source of truth.

## satisfies (TypeScript 4.9)
`satisfies` checks that a value matches a type without widening its inferred type:
```ts
const routes = {
  home: "/",
  user: "/users/:id",
} satisfies Record<string, string>;
routes.user; // still known as a specific key; typos like routes.usr are errors
```
Contrast with an annotation (`const routes: Record<string, string>`), which loses the specific keys.

## Enums
Numeric enums have reverse mappings and accept any number in older versions; string enums are nominal-ish and emit objects. `const enum` is inlined but problematic with isolated module compilers. Under `erasableSyntaxOnly` (TS 5.8), enums are disallowed because they need code generation. Many teams prefer union literal types plus `as const` objects.

## Interview questions
- Union of string literals vs enum: which do you prefer and why?
- What does `as const` do?
- `satisfies` vs a type annotation?
