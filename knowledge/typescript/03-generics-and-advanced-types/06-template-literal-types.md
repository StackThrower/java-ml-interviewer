# Generics and Advanced Types: Template literal types

## Basics
Template literal types build string literal types from other types:
```ts
type Lang = "en" | "de";
type Page = "home" | "about";
type Route = `/${Lang}/${Page}`; // 4 combinations
type EventName<T extends string> = `on${Capitalize<T>}`; // "onClick" from "click"
```
Unions in a template literal produce the Cartesian product, which can explode in size, so keep inputs small.

## Pattern matching strings
Combined with conditional types and `infer`, template literals parse strings at the type level:
```ts
type Split<S extends string, D extends string> =
  S extends `${infer Head}${D}${infer Tail}` ? [Head, ...Split<Tail, D>] : [S];
type Parts = Split<"a.b.c", ".">; // ["a", "b", "c"]
```

## Practical uses
- Typed event emitters: `on(event: `${Entity}:${"created" | "deleted"}`, ...)`.
- CSS-in-TS values: `` type Px = `${number}px` ``.
- Typed i18n keys from nested translation objects (dot paths).
- Route parameter extraction for routers and API clients.
- Getter/setter names with key remapping in mapped types.
- Environment variable names (`` `VITE_${string}` ``).

## Dot-path keys example
```ts
type Paths<T> = { [K in keyof T & string]: T[K] extends object ? `${K}` | `${K}.${Paths<T[K]>}` : `${K}` }[keyof T & string];
```
Such recursive types are elegant but can be slow on large objects; set reasonable depth limits.

## Limitations
They work on literal types only; at runtime the string still needs validation. Very complex type-level parsing harms compile time and error readability.

## Interview questions
- How would you type `on("user:created", handler)` for a fixed set of events?
- What does `` `${number}px` `` accept?
- Extract route parameters from `"/users/:id"` at the type level.
