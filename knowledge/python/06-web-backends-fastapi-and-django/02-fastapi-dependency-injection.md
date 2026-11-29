# Web Backends: FastAPI and Django — FastAPI dependency injection

## Depends
Dependencies are functions (or classes) whose parameters FastAPI resolves recursively, just like endpoint parameters:
```python
async def get_db() -> AsyncIterator[AsyncSession]:
    async with SessionLocal() as session:
        yield session

async def current_user(token: Annotated[str, Depends(oauth2_scheme)],
                       db: Annotated[AsyncSession, Depends(get_db)]) -> User:
    user = await users.by_token(db, token)
    if not user: raise HTTPException(401)
    return user

@app.get("/me")
async def me(user: Annotated[User, Depends(current_user)]) -> UserOut: return user
```

## Yield dependencies
Code after `yield` runs once the endpoint has finished: closing sessions, committing or rolling back, releasing locks. Wrap `yield` in `try`/`except`/`finally` to handle errors raised by the endpoint. The exact moment of cleanup relative to sending the response has changed between FastAPI versions, so don't rely on a yield dependency's resources inside background tasks or long streaming responses; open a fresh session there instead.

## Caching per request
A dependency used several times in one request is evaluated once by default (`use_cache=False` disables this). Dependencies can be declared on routers or the app (`dependencies=[Depends(verify_api_key)]`) for checks that don't return values.

## Testing with overrides
`app.dependency_overrides[get_db] = lambda: test_session` swaps implementations in tests without monkeypatching, one of FastAPI's biggest testing advantages. Clear overrides after tests.

## Typical dependencies
Database sessions, the authenticated user, permission checks (`require_role("admin")` as a dependency factory), pagination parameters, settings objects, rate limiting, and service objects built from other dependencies.

## Design advice
Keep business logic in plain service functions or classes that receive their dependencies explicitly; FastAPI's `Depends` belongs at the HTTP boundary. This keeps logic reusable from CLI tasks and workers.

## Interview questions
- How would you implement "current user" auth in FastAPI?
- How do you replace the database in tests?
- What happens after `yield` in a dependency?
