# Generics and Advanced Types: Mapped types

## Syntax
A mapped type iterates over keys to build a new object type:
```ts
type Flags<T> = { [K in keyof T]: boolean };
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## Modifiers
`+` and `-` add or remove modifiers: `{ -readonly [K in keyof T]: T[K] }` makes properties mutable, `{ [K in keyof T]-?: T[K] }` makes them required (this is how `Required<T>` works). Mapped types over `keyof T` are homomorphic: they preserve the original optional and readonly modifiers.

## Key remapping (TS 4.1)
`as` renames or filters keys:
```ts
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
// { getName: () => string; getAge: () => number }
type OnlyStrings<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] };
```
Mapping a key to `never` removes it.

## Mapping over unions
`{ [K in "a" | "b"]: number }` equals `Record<"a" | "b", number>`. You can map over any union of string, number or symbol literals, for example to build an event handler map from an event-name union.

## Real-world uses
Form state (`{ [K in keyof Form]: { value: Form[K]; error?: string } }`), API clients generated from route maps, ORM select results, feature flag objects, and transforming DTOs (making all fields nullable for PATCH requests).

## Limits
Mapped types are shallow unless written recursively. Deep recursive types can slow the compiler or hit depth limits ("Type instantiation is excessively deep").

## Interview questions
- Implement `Partial`, `Required` and `Readonly` yourself.
- How do you remove keys whose values are functions?
- What does `-?` do?
