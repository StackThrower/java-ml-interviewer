# Typing, Testing and Packaging: pytest fundamentals

## Why pytest
Plain `assert` statements with rich failure introspection (pytest rewrites assertions to show values), automatic test discovery (`test_*.py`, `test_*` functions, `Test*` classes), fixtures, parametrization, and a large plugin ecosystem. It runs `unittest` tests too.

## Writing tests
```python
def test_total_includes_tax():
    order = Order(items=[Item(price=100)])
    assert order.total(tax_rate=0.2) == 120

def test_rejects_negative_quantity():
    with pytest.raises(ValueError, match="quantity"):
        Item(price=10, quantity=-1)
```
Use `pytest.approx` for floats. Follow arrange-act-assert, give tests descriptive names, and test one behavior per test.

## Parametrization
```python
@pytest.mark.parametrize("raw, expected", [("1", 1), (" 2 ", 2), ("-3", -3)])
def test_parse_int(raw, expected):
    assert parse_int(raw) == expected
```
`pytest.param(..., id="name", marks=pytest.mark.xfail)` names or marks cases. Stacking parametrize decorators gives the Cartesian product.

## Marks and selection
`@pytest.mark.slow` with `-m "not slow"`, `skip`/`skipif`, `xfail` for known bugs. Register custom marks in configuration to avoid warnings. Run subsets with `-k "parse and not slow"`, stop at first failure with `-x`, rerun failures with `--lf`, and parallelize with `pytest-xdist` (`-n auto`).

## Configuration
In `pyproject.toml` under `[tool.pytest.ini_options]`: `testpaths`, `addopts = "-ra --strict-markers"`, `filterwarnings = ["error"]`. `conftest.py` files share fixtures and hooks per directory.

## Coverage
`pytest-cov` (`--cov=src --cov-report=term-missing --cov-branch`). Coverage shows untested code; it doesn't prove tests are good. Mutation testing (`mutmut`) checks test strength.

## Interview questions
- How does pytest show assertion details with a plain `assert`?
- How do you test that an exception is raised?
- What does parametrize give you over a loop inside a test?
