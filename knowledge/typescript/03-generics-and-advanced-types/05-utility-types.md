# Generics and Advanced Types: Built-in utility types

## Object transformations
- `Partial<T>`: all properties optional (PATCH payloads, defaults merging).
- `Required<T>`: all properties required.
- `Readonly<T>`: all properties readonly (shallow).
- `Pick<T, K>`: keep some properties; `Omit<T, K>`: remove some. `Omit` isn't distributive over unions; for union types write `T extends any ? Omit<T, K> : never`.
- `Record<K, V>`: an object type with keys K and values V.

## Union operations
- `Exclude<T, U>`: remove members assignable to U (`Exclude<Status, "deleted">`).
- `Extract<T, U>`: keep members assignable to U (`Extract<Event, { type: "click" }>` selects a discriminated-union variant).
- `NonNullable<T>`: remove `null` and `undefined`.

## Function and class helpers
`Parameters<F>`, `ReturnType<F>`, `ConstructorParameters<C>`, `InstanceType<C>`, `ThisParameterType`, `OmitThisParameter`.

## Promise and inference helpers
`Awaited<T>` recursively unwraps promises (used by `Promise.all` typings). `NoInfer<T>` (5.4) stops a parameter from influencing inference.

## String helpers
`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize` operate on string literal types, typically with template literals and key remapping.

## Composition examples
```ts
type CreateUser = Omit<User, "id" | "createdAt">;
type UpdateUser = Partial<CreateUser> & Pick<User, "id">;
type UserSummary = Pick<User, "id" | "name">;
type ApiResult<T> = Awaited<ReturnType<typeof fetchUser>>;
```
Deriving DTO types from one model keeps types consistent as the model changes. For runtime validation, derive both from a schema instead (`z.infer<typeof UserSchema>`).

## Interview questions
- `Pick` vs `Omit`: when does `Omit` surprise you with unions?
- How would you type an update payload where only `id` is required?
- What does `Awaited` do?
