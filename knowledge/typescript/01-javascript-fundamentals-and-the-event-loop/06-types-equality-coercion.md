# JavaScript Fundamentals and the Event Loop: Types, equality and coercion

## Primitive types
`string`, `number` (IEEE 754 double), `bigint`, `boolean`, `undefined`, `null`, `symbol`. Everything else is an object (arrays, functions, dates). `typeof null === "object"` is a historical bug; `typeof function(){} === "function"`. Use `Array.isArray` for arrays.

## Equality
`===` compares without coercion (objects by reference). `==` coerces: `"1" == 1`, `0 == ""`, `null == undefined` are all true, but `null == 0` is false. The common accepted use is `x == null` to check null or undefined at once. `Object.is` is like `===` but treats `NaN` as equal to itself and distinguishes `+0` from `-0`.

## Truthiness
Falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy, including `"0"`, `[]` and `{}`. `if (count)` wrongly treats 0 as missing; use `??` (nullish coalescing), which only falls back for `null` or `undefined`: `const n = input ?? 10`. Optional chaining `a?.b?.c` short-circuits on null or undefined.

## Numbers
`0.1 + 0.2 === 0.30000000000000004`. Compare with a tolerance (`Math.abs(a - b) < Number.EPSILON`) or use integer cents for money (or a decimal library). Integers are exact only up to `Number.MAX_SAFE_INTEGER` (2^53 − 1), so use `bigint` for 64-bit IDs (or keep them as strings). `NaN !== NaN`; check with `Number.isNaN`. `parseInt("08")` is 8 but always pass a radix.

## Coercion surprises
`[] + []` is `""`, `[] + {}` is `"[object Object]"`, `"5" - 2` is 3 but `"5" + 2` is `"52"`. Explicit conversion with `Number()`, `String()` and `Boolean()` avoids surprises.

## Copying
Spread and `Object.assign` are shallow. `structuredClone` deep-copies (supports Maps, Sets, Dates, cycles; not functions or class prototypes). `JSON.parse(JSON.stringify(x))` loses dates, `undefined` and functions.

## Interview questions
- `??` vs `||`?
- Why is `0.1 + 0.2 !== 0.3`?
- How do you deep-copy an object?
