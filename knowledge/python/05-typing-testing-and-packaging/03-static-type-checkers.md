# Typing, Testing and Packaging: Static type checkers and runtime validation

## Tools
- **mypy**: the reference checker; configurable strictness (`strict = true`), plugins (Django, Pydantic), incremental cache.
- **Pyright** (and Pylance in VS Code): fast, strong inference, good editor integration.
- Newer Rust-based checkers (Astral's ty, Meta's Pyrefly) focus on speed for large codebases.
Run the checker in CI and pre-commit hooks so type errors block merges.

## Strictness settings that matter
`disallow_untyped_defs`, `no_implicit_optional`, `warn_return_any`, `warn_unused_ignores`, `strict_optional`. Adopt per module with `[[tool.mypy.overrides]]` to roll strictness out gradually in legacy code.

## Common errors and fixes
- "Item None of Optional[X] has no attribute": narrow with an `if x is None` check or early return.
- Returning `Any` from untyped libraries: add stubs or wrap the library behind a typed function.
- Mutable default container types: annotate `items: list[str] | None = None`.
- `TypedDict` for JSON-like dicts instead of `dict[str, Any]`.
- `cast()` tells the checker to trust you; it does nothing at runtime, so use it rarely.

## Runtime validation
Static checks don't validate external data (HTTP bodies, files, environment variables, LLM outputs). Validate at boundaries with Pydantic (`model_validate`, `TypeAdapter`), msgspec or attrs validators, then pass typed objects inward. `beartype` and `typeguard` check annotations at runtime, mainly in tests.

## Benefits to mention
Fewer production `AttributeError`/`TypeError` bugs, IDE autocompletion, safer refactors, and type hints as documentation. Costs: learning curve, friction with dynamic patterns, and incomplete typing in some libraries.

## Interview questions
- How would you introduce type checking into a large untyped codebase?
- Why validate at runtime if you already use mypy?
- What does `cast` do at runtime?
