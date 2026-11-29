# Generics and Advanced Types: Recursive and variadic tuple types

## Recursive types
Types can refer to themselves, which is necessary for trees and JSON:
```ts
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Tree<T> = { value: T; children: Tree<T>[] };
type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
```
Recursive conditional types (TS 4.1+) enable type-level algorithms, but the compiler caps instantiation depth (tail-recursive conditional types, optimized since TS 4.5, get a much higher limit), producing "Type instantiation is excessively deep and possibly infinite" when exceeded.

## Variadic tuple types (TS 4.0)
Spreads in tuple types can be generic:
```ts
type Concat<A extends unknown[], B extends unknown[]> = [...A, ...B];
function partial<T extends unknown[], U extends unknown[], R>(
  fn: (...args: [...T, ...U]) => R, ...head: T
): (...tail: U) => R { return (...tail) => fn(...head, ...tail); }
```
This types `bind`-like helpers, middleware chains, and `Promise.all` (which maps a tuple of promises to a tuple of results).

## Mapped types over tuples
Mapped types preserve tuple-ness: `{ [K in keyof T]: Promise<T[K]> }` on a tuple gives a tuple of promises, which is exactly how `Promise.all` is typed with `Awaited`.

## Type-level arithmetic (and why to avoid it)
Tuple length tricks (`T["length"]`) allow counting at the type level, as seen in type challenges. It's a fun exercise but rarely belongs in production code because of compile time and readability.

## Performance
Large unions, deep recursion and big template literal products slow down editors. `tsc --extendedDiagnostics` and `--generateTrace` help find expensive types. Prefer interfaces over large intersections and cap recursion depth with a counter.

## Interview questions
- How would you type arbitrary JSON?
- How does TypeScript type `Promise.all` for a tuple?
- What causes "Type instantiation is excessively deep"?
