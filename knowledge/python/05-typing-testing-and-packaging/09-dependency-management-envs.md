# Typing, Testing and Packaging: Virtual environments and dependency management

## Virtual environments
A venv is an isolated directory with its own interpreter link and `site-packages`, so projects don't conflict. Create with `python -m venv .venv` or `uv venv`. Never install project dependencies into the system Python; many distributions now block it (PEP 668, "externally managed environment").

## Tools
- **pip** + `requirements.txt`: the baseline. `pip freeze` captures exact versions, and `pip-tools` (`pip-compile`) generates pinned files with hashes from loose inputs.
- **uv** (Astral): a very fast Rust-based tool that replaces pip, pip-tools, virtualenv, pyenv and pipx in many workflows: `uv add`, `uv lock`, `uv sync`, `uv run`, `uv python install`, and `uvx` for one-off tools. It writes a cross-platform `uv.lock`.
- **Poetry** and **PDM**: project managers with lock files and publishing.
- **conda/mamba**: environments that include non-Python binaries (CUDA, MKL, GDAL), popular in data science.
- **pipx / uv tool**: install CLI tools in isolated environments.

## Lock files
A lock file pins the full dependency tree (including transitive dependencies) with hashes, so CI and production install exactly what was tested. PEP 751 standardized a lock file format (`pylock.toml`). Update dependencies deliberately (Dependabot or Renovate) and run tests on updates.

## Resolution problems
Conflicts arise when two packages require incompatible versions of a third. Modern resolvers backtrack to find a solution or report the conflict. Over-pinning in libraries causes most conflicts.

## Security
Pin with hashes (`--require-hashes`), audit with `pip-audit`, watch out for typosquatting, and use private indexes carefully (dependency confusion attacks).

## Docker
Use slim base images, install from the lock file in a cached layer before copying source, use multi-stage builds for compiled dependencies, and run as a non-root user.

## Interview questions
- Why use a lock file in an application?
- What problem does uv solve compared with pip?
- How do you make builds reproducible?
