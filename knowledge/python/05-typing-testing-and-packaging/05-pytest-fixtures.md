# Typing, Testing and Packaging: pytest fixtures

## Basics
Fixtures provide test dependencies by name:
```python
@pytest.fixture
def db_session():
    session = make_session()
    yield session          # the test runs here
    session.rollback(); session.close()

def test_create_user(db_session):
    create_user(db_session, "ann")
```
Code after `yield` is teardown and runs even if the test fails.

## Scope
`function` (default, fresh per test), `class`, `module`, `package`, and `session` (once per run, for expensive resources like a Docker database). Wider scopes are faster but share state, so combine a session-scoped database with function-scoped transactions rolled back after each test.

## Composition and conftest
Fixtures can depend on other fixtures. Put shared fixtures in `conftest.py`; they're discovered automatically for that directory tree. `autouse=True` applies a fixture to every test in scope; use sparingly because it hides dependencies.

## Factories and parametrized fixtures
A fixture can return a factory function (`make_user(name="x", admin=True)`) to create several customized objects in one test. `@pytest.fixture(params=["sqlite", "postgres"])` runs every dependent test once per parameter, accessed via `request.param`.

## Built-in fixtures
`tmp_path` (a unique temporary directory as a `pathlib.Path`), `monkeypatch` (set environment variables, attributes and dict items, reverted after the test), `capsys`/`capfd` (captured output), `caplog` (log records), and `request` (test metadata, `addfinalizer`).

## Async tests
`pytest-asyncio` or `anyio` run `async def` tests and async fixtures; configure the event loop scope to match fixture scopes.

## Interview questions
- How would you give each test a clean database cheaply?
- `yield` fixtures vs `addfinalizer`?
- What's the risk of session-scoped mutable fixtures?
