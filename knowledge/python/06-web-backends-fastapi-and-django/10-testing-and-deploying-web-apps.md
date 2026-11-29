# Web Backends: FastAPI and Django — Testing and deploying web applications

## Testing FastAPI
```python
from fastapi.testclient import TestClient
client = TestClient(app)

def test_create_order(override_db):
    r = client.post("/orders", json={"sku": "ABC", "quantity": 2})
    assert r.status_code == 201
    assert r.json()["quantity"] == 2
```
For async tests, use `httpx.AsyncClient(transport=ASGITransport(app=app))` with pytest-asyncio or anyio. Override dependencies (`app.dependency_overrides`) for the database and auth. Use a real PostgreSQL via Testcontainers and roll back a transaction per test.

## Testing Django
`django.test.TestCase` wraps each test in a transaction that's rolled back; `TransactionTestCase` is needed when testing transaction behavior itself. `pytest-django` provides the `db`, `client` and `django_user_model` fixtures and `@pytest.mark.django_db`. Use `assertNumQueries` to lock in query counts, `override_settings` for configuration, and factory_boy for data. DRF has `APIClient` with `force_authenticate`.

## Containerizing
Multi-stage Dockerfile: install dependencies from the lock file in a cached layer, copy the source, run as a non-root user, and start with a production server (`gunicorn -k uvicorn.workers.UvicornWorker`, `uvicorn --workers`, or `gunicorn` for WSGI). Set `PYTHONUNBUFFERED=1` so logs flush. Collect static files at build time (Django) and serve them via WhiteNoise or a CDN.

## Configuration
Twelve-factor style: configuration from environment variables validated at startup, secrets from a secret manager, separate settings for each environment, `DEBUG=False` in production.

## Release process
Run migrations as a separate job before rolling out new code, and keep migrations backward compatible so old and new versions can run side by side during a rolling deploy. Health and readiness endpoints let the orchestrator route traffic only to ready instances. Monitor error rates and latency after deploys, with fast rollback.

## Interview questions
- How do you test an endpoint that requires authentication?
- How do you deploy a schema change with zero downtime?
- What goes into a production Dockerfile for a Python web app?
