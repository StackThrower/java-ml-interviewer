# Typing, Testing and Packaging: Type hints fundamentals

## What type hints do
Annotations (`def greet(name: str) -> str:`) are not enforced at runtime; they're metadata used by static type checkers (mypy, Pyright, and newer ones like ty and Pyrefly), IDEs, and runtime libraries that opt in (Pydantic, FastAPI, dataclasses). They catch bugs early, document intent, and enable safe refactoring.

## Core syntax (modern)
- Built-in generics: `list[int]`, `dict[str, float]`, `tuple[int, ...]` (3.9).
- Unions: `int | None` (3.10) instead of `Optional[int]` or `Union[...]`.
- `Callable[[int, str], bool]`, `Iterable[T]`, `Mapping[K, V]` from `collections.abc`; accept abstract types in parameters, return concrete ones.
- `Any` turns checking off; `object` accepts anything but requires narrowing before use.
- `Literal["r", "w"]`, `Final`, `ClassVar`, `TypedDict`, `NewType("UserId", int)`.
- Type aliases: `type UserMap = dict[str, User]` (3.12, PEP 695).

## Narrowing
Checkers narrow types through `isinstance`, `is None` checks, `match` statements, truthiness, and user-defined `TypeGuard` / `TypeIs` (3.13) functions. `assert x is not None` also narrows.

## Annotations at runtime
`from __future__ import annotations` made all annotations lazy strings (PEP 563). Python 3.14 implements deferred evaluation natively (PEP 649/749): annotations are evaluated only when accessed, solving forward-reference problems without string quotes. Read them with `typing.get_type_hints` or `annotationlib`.

## Gradual typing strategy
Add hints to public APIs and new code first, run the checker in CI, tighten settings over time (`strict` mode), and use `# type: ignore[code]` sparingly with an error code. Stub packages (`types-requests`) provide hints for untyped libraries.

## Interview questions
- Are type hints enforced at runtime?
- `Optional[int]` vs `int | None` vs a default of `None`?
- Why accept `Iterable` but return `list`?
