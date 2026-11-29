# Generics and Advanced Types: Conditional types and infer

## Syntax
`T extends U ? X : Y` picks a type based on assignability:
```ts
type IsString<T> = T extends string ? true : false;
type NonNullish<T> = T extends null | undefined ? never : T;
```

## Distribution over unions
When the checked type is a naked type parameter, conditional types distribute over unions: `NonNullish<string | null>` becomes `NonNullish<string> | NonNullish<null>`, giving `string`. That's how `Exclude<T, U>` (`T extends U ? never : T`) and `Extract` work. Wrap in a tuple to prevent distribution: `[T] extends [U] ? X : Y`. A related trick: `[T] extends [never]` correctly detects `never`, which otherwise distributes to `never`.

## infer
`infer` declares a type variable captured from the matched structure:
```ts
type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;
type Unpromise<T> = T extends Promise<infer V> ? Unpromise<V> : T; // like Awaited
type FirstArg<F> = F extends (first: infer A, ...rest: any[]) => any ? A : never;
```
`infer X extends string` (TS 4.7) adds a constraint to the inferred type.

## Template literal inference
```ts
type RouteParams<S> = S extends `${string}:${infer P}/${infer Rest}` ? P | RouteParams<`/${Rest}`>
  : S extends `${string}:${infer P}` ? P : never;
type P = RouteParams<"/users/:id/posts/:postId">; // "id" | "postId"
```
This is how typed routers (Express typings, tRPC, TanStack Router) extract parameter names.

## Practical guidance
Conditional types are powerful for library authors; in application code, prefer simple, readable types. Hide complexity behind well-named aliases and test them with type assertions (`expectTypeOf`).

## Interview questions
- How does `Exclude` work?
- What is distributive conditional typing and how do you disable it?
- Implement `ReturnType` with `infer`.
