# TypeScript Type System Basics: Arrays, tuples, records and readonly

## Arrays
`string[]` and `Array<string>` are equivalent. `readonly string[]` (or `ReadonlyArray<string>`) removes mutating methods (`push`, `splice`, `sort` in place), so functions that only read should accept readonly arrays; a mutable array can be passed to a readonly parameter but not vice versa. ES2023 added non-mutating `toSorted`, `toReversed`, `toSpliced` and `with`, which are typed in the `ES2023` lib.

## Tuples
Fixed-length arrays with known element types: `[string, number]`. Labeled tuples document meaning: `type Range = [start: number, end: number]`. Optional elements `[string, number?]` and rest elements `[string, ...number[]]` are supported. React's `useState` returns a tuple. Use `as const` to infer tuples from literals (`[1, "a"] as const` becomes `readonly [1, "a"]`).

## Index signatures and Record
`{ [key: string]: number }` or `Record<string, number>` for dictionaries. Without `noUncheckedIndexedAccess`, `dict["missing"]` is typed `number` but is `undefined` at runtime. `Record<"a" | "b", number>` requires exactly those keys, which is useful for exhaustive lookup tables. Use `Map<K, V>` when keys are dynamic, non-string, or frequently added and removed.

## Readonly objects
`Readonly<T>` makes properties readonly (shallow). For deep immutability, write a recursive `DeepReadonly<T>` or use `as const` on literals. `readonly` is compile-time only; `Object.freeze` enforces at runtime (also shallow) and its return type is `Readonly<T>`.

## Iterating with types
`Object.keys(obj)` returns `string[]`, not `(keyof T)[]`, because structural typing means objects may have extra keys. Use `Object.entries` with a cast, or iterate a known key array.

## Interview questions
- Why does `Object.keys` return `string[]`?
- When would you use a tuple instead of an object?
- `Record` vs `Map`?
