# Typing, Testing and Packaging: Packaging with pyproject.toml

## pyproject.toml
The standard project file (PEPs 517, 518, 621). It declares the build backend and project metadata in one place:
```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "acme-payments"
version = "1.4.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27", "pydantic>=2"]

[project.optional-dependencies]
postgres = ["asyncpg>=0.29"]

[project.scripts]
acme = "acme_payments.cli:main"
```
Dependency groups (PEP 735, `[dependency-groups]`) hold dev-only dependencies like test and lint tools. Tool configuration (`[tool.ruff]`, `[tool.mypy]`, `[tool.pytest.ini_options]`) lives in the same file. `setup.py` is legacy; setuptools still works through pyproject.

## Build backends
Hatchling, setuptools, Flit, PDM-backend, Poetry-core, and uv's build backend. `python -m build` (or `uv build`) produces an sdist (`.tar.gz` source) and a wheel (`.whl`, a pre-built zip that installs without running code). Platform-specific wheels contain compiled extensions; `cibuildwheel` builds them for many platforms.

## src layout
Putting code in `src/package_name/` prevents tests from accidentally importing the local folder instead of the installed package, catching packaging mistakes early. Install in editable mode for development (`pip install -e .` or `uv sync`).

## Versioning and publishing
Semantic versioning, single-sourced versions (from a file or git tags via `hatch-vcs` / `setuptools-scm`), publishing to PyPI with trusted publishing from CI (OIDC, no long-lived tokens).

## Libraries vs applications
Libraries declare loose, compatible ranges (`>=2,<3`) so they combine with other packages. Applications pin exact versions through a lock file for reproducible deployments.

## Interview questions
- What's the difference between an sdist and a wheel?
- Why use the src layout?
- Should a library pin exact dependency versions?
