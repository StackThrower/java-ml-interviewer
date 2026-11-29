# Functions, Decorators and Generators: Structural pattern matching (match/case)

## Basics (Python 3.10, PEP 634)
```python
match command.split():
    case ["go", direction]: move(direction)
    case ["take", *items]: take(items)
    case ["quit" | "exit"]: quit()
    case _: print("unknown")
```
`match` checks patterns top to bottom and runs the first that matches. `_` is the wildcard.

## Pattern kinds
- Literals: `case 404:`, `case "admin":`, `case None:`.
- Captures: a bare name binds the value. `case x:` matches anything, so it must come last.
- Constants must be dotted names (`case Color.RED:` or `case http.HTTPStatus.OK:`); a bare name like `case RED:` is a capture, a famous pitfall that silently matches everything.
- Sequences: `[x, y]`, `[first, *rest]`. Strings don't match sequence patterns.
- Mappings: `{"type": "click", "pos": (x, y)}` matches dicts that contain at least these keys; `**rest` captures the others.
- Classes: `Point(x=0, y=y)`, or positionally when the class defines `__match_args__` (dataclasses and NamedTuples do it automatically).
- OR patterns `|`, AS patterns `case [x, y] as pair`, and guards `case Point(x, y) if x == y:`.

## Good use cases
Parsing commands and tokens, handling JSON-like messages or events by shape, walking ASTs, and replacing long `isinstance` / `elif` chains over structured data.

## When not to use it
Simple value switches are fine with dicts or `if`/`elif`. `match` isn't a performance optimization; patterns are checked sequentially.

## Interview questions
- Why does `case RED:` match everything?
- How do class patterns work with positional arguments?
- Rewrite a message handler using `match`.
