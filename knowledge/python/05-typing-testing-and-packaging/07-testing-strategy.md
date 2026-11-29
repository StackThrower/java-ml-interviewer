# Typing, Testing and Packaging: Testing strategy for Python services

## Layers
- **Unit tests:** pure logic, fast, the majority of tests.
- **Integration tests:** real database, cache or queue (Testcontainers or docker-compose), repository and query correctness, migrations.
- **API tests:** the web layer through a test client (`fastapi.testclient.TestClient`, `httpx.AsyncClient` with an ASGI transport, Django's test client), checking status codes, validation and serialization.
- **End-to-end tests:** a few critical user flows against a deployed environment.
- **Contract tests** between services (Pact) and schema checks for OpenAPI.

## Property-based testing
Hypothesis generates inputs from strategies and shrinks failures to minimal examples:
```python
@given(st.lists(st.integers()))
def test_sort_is_idempotent(xs):
    assert sorted(sorted(xs)) == sorted(xs)
```
It's great for parsers, serializers (round-trip properties), and math-heavy code.

## Test data
Factories (`factory_boy`, `polyfactory`) instead of large shared fixtures; each test creates the data it needs. Avoid depending on test execution order.

## Flaky tests
Common causes: time and timezones, randomness, order dependence, shared global state, network calls, and async timing. Fixes: freeze time, seed randomness, isolate state, mock the network, and use awaitable synchronization instead of `sleep`. `pytest-randomly` shuffles order to expose dependencies.

## CI practices
Run linting (Ruff), type checking, and tests on every pull request; test against supported Python versions (`tox` or `nox` matrices); fail on warnings; and track coverage trends rather than chasing 100%.

## Interview questions
- How do you test code that depends on the current time?
- What would you test with Hypothesis?
- How do you keep a test suite fast as it grows?
