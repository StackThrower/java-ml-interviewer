# Built-in Data Structures: Comprehensions and generator expressions

## Forms
List `[x * x for x in xs]`, set `{w.lower() for w in words}`, dict `{k: v for k, v in pairs}`, and generator expressions `(x * x for x in xs)`. Multiple `for` clauses nest left to right: `[(i, j) for i in range(3) for j in range(i)]`. Conditions filter (`if x`), while a conditional expression transforms (`[x if x > 0 else 0 for x in xs]`).

## Scope
Comprehensions have their own scope, so the loop variable doesn't leak (unlike Python 2). PEP 709 (3.12) inlined list, dict and set comprehensions for speed while keeping the isolation. The walrus operator can capture values: `[y for x in data if (y := f(x)) is not None]` avoids calling `f` twice; an assignment expression inside a comprehension binds in the enclosing scope.

## Generator expressions
They produce values lazily, using constant memory. Pass them directly to consuming functions: `sum(x * x for x in xs)`, `any(...)`, `max(...)`, `"".join(...)`. `any` and `all` short-circuit. A generator expression can be consumed only once.

## Performance
Comprehensions are usually faster than equivalent `for` loops with `append` because the loop runs in optimized bytecode. For large data, a generator expression avoids building an intermediate list. `map`/`filter` with built-in functions can be marginally faster than comprehensions, but comprehensions are generally more readable.

## Readability limits
More than two `for` clauses, or nested conditionals, usually read better as explicit loops or helper functions. Don't use a list comprehension only for side effects (`[print(x) for x in xs]`).

## Late binding in closures
`[lambda: i for i in range(3)]` creates lambdas that all return 2, because `i` is looked up when called. Bind early with a default argument: `lambda i=i: i`.

## Interview questions
- List comprehension vs generator expression: memory and speed?
- Why do all the lambdas return the same value?
- Flatten a list of lists with a comprehension.
