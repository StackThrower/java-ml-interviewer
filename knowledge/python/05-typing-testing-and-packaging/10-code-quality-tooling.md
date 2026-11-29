# Typing, Testing and Packaging: Linting, formatting and code quality

## Formatting
Use an automatic formatter so style debates disappear and diffs stay small: Black or the Black-compatible `ruff format`. Configure line length once in `pyproject.toml`.

## Linting
Ruff (Rust-based) replaces Flake8, isort, pyupgrade, pydocstyle and many plugins with one fast tool. Useful rule sets: `E`/`F` (pyflakes and pycodestyle), `I` (import sorting), `B` (bugbear: mutable defaults, loop-variable closures), `UP` (pyupgrade to modern syntax), `SIM` (simplifications), `S` (bandit security checks), `ASYNC` (blocking calls in async code), `PT` (pytest style). `ruff check --fix` auto-fixes many issues. Pylint offers deeper but slower analysis.

## Pre-commit hooks
The `pre-commit` framework runs formatters, linters and type checkers on staged files before each commit, and CI runs the same hooks on all files to catch skipped hooks.

## Documentation
Docstrings (Google or NumPy style), type hints as part of the docs, and generated API docs with Sphinx or MkDocs (mkdocstrings). Doctests can keep simple examples correct.

## Logging
Use the `logging` module with module-level loggers (`logging.getLogger(__name__)`), lazy formatting (`log.info("user %s", uid)`), and configure handlers only in the application entry point, never in libraries. Use structured JSON logs (structlog) in services, and never log secrets or personal data.

## Configuration and secrets
Read configuration from environment variables with validation (`pydantic-settings`), keep secrets out of the repository, and fail fast at startup on missing settings.

## Security tooling
`pip-audit` or Safety for vulnerable dependencies, Bandit or Ruff `S` rules for insecure code (`eval`, `pickle` on untrusted data, `subprocess` with `shell=True`, hardcoded passwords, weak hashing), and secret scanners in CI.

## Interview questions
- What does your ideal Python CI pipeline look like?
- Why shouldn't libraries configure logging handlers?
- Name some security issues a linter can catch.
