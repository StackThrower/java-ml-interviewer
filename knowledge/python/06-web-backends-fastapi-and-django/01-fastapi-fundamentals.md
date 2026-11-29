# Web Backends: FastAPI and Django — FastAPI fundamentals

## What FastAPI is
An ASGI framework built on Starlette (HTTP, routing, websockets) and Pydantic (validation and serialization). Type hints on endpoint parameters drive request parsing, validation, documentation (automatic OpenAPI, Swagger UI at `/docs`), and editor support.

## Parameters
```python
@app.get("/users/{user_id}/orders")
async def list_orders(user_id: int, status: OrderStatus | None = None,
                      limit: int = Query(20, le=100)) -> list[OrderOut]:
    ...
```
Path parameters come from the URL template, simple-typed parameters not in the path are query parameters, and Pydantic model parameters are the JSON body. `Header`, `Cookie`, `Form` and `File` declare other sources; `Annotated[int, Query(ge=1)]` is the recommended style. Invalid input returns a 422 response with details automatically.

## Response models
The return annotation or `response_model=` filters and validates output, so internal fields (like password hashes) aren't leaked. Use separate input and output schemas (`UserCreate`, `UserOut`). Set `status_code=201` for creation endpoints.

## async def vs def
`async def` endpoints run on the event loop and must use non-blocking libraries. Plain `def` endpoints run in a thread pool, which is safe for blocking code. A blocking call inside `async def` stalls every request on that worker.

## Application structure
`APIRouter` modules per domain (`users`, `orders`) included with prefixes and tags; a `lifespan` context manager for startup and shutdown (creating database pools and HTTP clients); settings via `pydantic-settings`; middleware for CORS, request IDs and timing; exception handlers that map domain errors to HTTP responses.

## Running
Uvicorn as the ASGI server (`fastapi run` or `uvicorn app:app --workers 4`), often behind a reverse proxy. Use several worker processes to use all CPU cores.

## Interview questions
- How does FastAPI know whether a parameter is path, query or body?
- Why define a response model?
- When does `async def` hurt performance?
