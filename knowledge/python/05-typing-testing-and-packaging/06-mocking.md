# Typing, Testing and Packaging: Mocking and test doubles

## unittest.mock
`Mock` and `MagicMock` accept any call or attribute and record usage: `m.assert_called_once_with(42)`, `m.call_args_list`. Configure behavior with `return_value` and `side_effect` (an exception, a list of successive values, or a function). `AsyncMock` handles coroutines.

## patch: where to patch
`patch` replaces an attribute for the duration of a test. Patch the name where it's looked up, not where it's defined: if `app/service.py` does `from app.client import fetch`, patch `"app.service.fetch"`, not `"app.client.fetch"`. This is the most common mocking mistake.
```python
def test_retry(mocker):  # pytest-mock fixture
    fetch = mocker.patch("app.service.fetch", side_effect=[TimeoutError, {"ok": True}])
    assert service.get_data() == {"ok": True}
    assert fetch.call_count == 2
```

## Autospec
`patch(..., autospec=True)` or `create_autospec(cls)` makes the mock match the real signature, so wrong arguments or misspelled methods fail instead of silently passing. Without it, `mock.asert_called()` (typo) used to pass silently (newer versions raise for some misspellings).

## Test doubles vocabulary
Dummy (unused placeholder), stub (canned answers), fake (working lightweight implementation, such as an in-memory repository), spy (records calls), mock (pre-programmed expectations). Fakes behind a Protocol often produce more robust tests than deep mocks.

## Don't over-mock
Mocking every collaborator couples tests to implementation details, so refactors break tests without behavior changes. Mock at architectural boundaries: HTTP (`respx`, `responses`, VCR-style recording), time (`freezegun`, `time-machine`), randomness, and external services. Use real databases via Docker (Testcontainers) for repository tests.

## Interview questions
- Why didn't my `patch` take effect?
- What does `autospec` protect against?
- Mock vs fake: which do you prefer for a repository and why?
