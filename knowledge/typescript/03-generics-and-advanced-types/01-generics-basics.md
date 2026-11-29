# Generics and Advanced Types: Generics fundamentals and constraints

## Why generics
Generics let a function, class or type work with many types while keeping the relationship between them:
```ts
function identity<T>(x: T): T { return x; }
const n = identity(42);          // T inferred as number
class Box<T> { constructor(public value: T) {} map<U>(f: (v: T) => U) { return new Box(f(this.value)); } }
```
Using `any` instead would lose the connection between input and output types.

## Constraints
`extends` restricts what a type parameter can be:
```ts
function longest<T extends { length: number }>(a: T, b: T): T { return a.length >= b.length ? a : b; }
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
```
`getProp(user, "email")` returns the exact property type and rejects unknown keys.

## Defaults
`interface ApiResponse<T = unknown> { data: T; status: number }` lets callers omit the argument.

## Inference tips
Let TypeScript infer type arguments from values. If inference picks a too-wide type, add a constraint. `const` type parameters (TS 5.0) infer literal types as if the argument had `as const`: `function tuple<const T extends readonly unknown[]>(...xs: T): T`. `NoInfer<T>` (TS 5.4) blocks inference from a particular parameter, such as a default value that shouldn't widen the type.

## Good practice
Type parameters should relate at least two things (an input and an output, or two inputs). A type parameter used only once (`function f<T>(x: T): void`) adds nothing; use the concrete type or `unknown`. Name parameters meaningfully when there are several (`TKey`, `TValue`).

## Generic React components and hooks
```tsx
function List<T>({ items, render }: { items: T[]; render: (item: T) => ReactNode }) { ... }
```
In `.tsx` files, arrow generics need a trailing comma (`<T,>`) to avoid JSX ambiguity.

## Interview questions
- Write a type-safe `getProperty(obj, key)`.
- When is a generic unnecessary?
- What do `const` type parameters do?
