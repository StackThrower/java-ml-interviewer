# JavaScript Fundamentals and the Event Loop: Scope, closures and hoisting

## Declarations
`var` is function-scoped, hoisted and initialized to `undefined`, and can be redeclared. `let` and `const` are block-scoped and hoisted but uninitialized until their declaration runs: accessing them earlier throws a `ReferenceError` (the temporal dead zone). `const` prevents rebinding, not mutation: `const arr = []; arr.push(1)` is fine. Function declarations are hoisted with their body; function expressions and arrow functions follow their variable's rules.

## Lexical scope
Scope is determined by where code is written, not where it's called. Inner functions see outer variables through the scope chain.

## Closures
A function keeps a reference to its defining scope even after the outer function returns:
```js
function makeCounter() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
}
```
Uses: data privacy, factories, memoization, partial application, event handlers, and module patterns.

## The loop classic
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3 3 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 0 1 2
```
`let` creates a fresh binding per iteration; `var` shares one function-scoped variable.

## Closure memory leaks
A closure retains every variable it references (and engines may retain the whole scope shared by sibling closures). A long-lived event listener, timer or cache entry that closes over a large object keeps it alive. Remove listeners (`AbortController` signals help), clear intervals, and avoid capturing big objects unnecessarily.

## Modules
ES modules have their own top-level scope; top-level `this` is `undefined`. They're strict by default, imports are live read-only bindings, and top-level `await` is allowed.

## Interview questions
- What is the temporal dead zone?
- Explain the `var` loop with `setTimeout` output.
- How can a closure leak memory?
