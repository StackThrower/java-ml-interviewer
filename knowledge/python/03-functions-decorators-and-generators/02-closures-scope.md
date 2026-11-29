# Functions, Decorators and Generators: Closures and scopes

## Closures
A nested function that references variables from the enclosing function forms a closure: Python keeps those variables alive in cells (`f.__closure__`) after the outer function returns.
```python
def counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc
```
`nonlocal` is needed to rebind an enclosing variable; without it, `count += 1` makes `count` local and raises `UnboundLocalError`. Mutating a captured object (`items.append`) doesn't need `nonlocal`.

## LEGB
Lookup order is Local, Enclosing, Global, Built-in. Assignment anywhere in a function body makes the name local for the whole body, determined at compile time. `global` binds at module level, which is usually a design smell.

## Late binding
Closures look up variables when called, not when created:
```python
funcs = [lambda: i for i in range(3)]
[f() for f in funcs]  # [2, 2, 2]
```
Fix with a default argument (`lambda i=i: i`) or `functools.partial`. The same issue appears with callbacks created in loops (GUI handlers, asyncio tasks).

## Closures vs classes
Closures are a lightweight way to keep state (counters, configured functions, decorators). When there are several pieces of state or several operations on them, a class is clearer.

## Interview questions
- What is a closure and where is the captured state stored?
- When do you need `nonlocal`?
- Explain the late-binding issue with lambdas in a loop.
