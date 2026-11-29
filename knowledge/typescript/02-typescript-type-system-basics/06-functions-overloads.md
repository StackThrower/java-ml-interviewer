# TypeScript Type System Basics: Typing functions, overloads and callbacks

## Parameters and returns
Annotate parameters always; return types are inferred but worth annotating on exported functions (clearer errors, faster compilation, stable public APIs). Optional parameters `x?: T` and default values `x = 10` both make a parameter optional; rest parameters `...args: string[]`.

## Function types
```ts
type Comparator<T> = (a: T, b: T) => number;
type AsyncHandler = (req: Request, signal: AbortSignal) => Promise<Response>;
```
Fewer parameters are assignable to more: a callback that ignores arguments is fine (`arr.map(() => 0)`).

## Overloads
Several signatures for one implementation, when the return type depends on the arguments:
```ts
function get(key: string): string | undefined;
function get(key: string, fallback: string): string;
function get(key: string, fallback?: string) { return store.get(key) ?? fallback; }
```
The implementation signature isn't visible to callers. Prefer unions or generics when they express the relationship more simply; overloads are resolved top to bottom, so order specific signatures first.

## Generic functions
`function first<T>(xs: readonly T[]): T | undefined` relates input and output types. Let inference work; explicit type arguments are rarely needed.

## this parameters and method variance
A fake first parameter `this: HTMLElement` types `this` inside functions. Method shorthand (`handle(x: Dog): void`) is checked bivariantly for historical reasons, while property-style function types (`handle: (x: Dog) => void`) are checked contravariantly under `strictFunctionTypes`, which is safer.

## Type-only helpers
`Parameters<typeof fn>`, `ReturnType<typeof fn>`, `Awaited<ReturnType<typeof fetchUser>>` and `ConstructorParameters<typeof Cls>` derive types from existing functions.

## Interview questions
- When are overloads better than a union parameter?
- Why annotate return types of exported functions?
- What is the difference between method and property syntax for function members?
