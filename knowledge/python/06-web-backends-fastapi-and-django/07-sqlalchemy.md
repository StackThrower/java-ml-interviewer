# Web Backends: FastAPI and Django — SQLAlchemy 2.0 and Alembic

## Typed ORM models (2.0 style)
```python
class Base(DeclarativeBase): pass

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(unique=True)
    orders: Mapped[list["Order"]] = relationship(back_populates="user")
```
`Mapped[...]` annotations give type checkers real types. Queries use `select()`: `session.scalars(select(User).where(User.email == e)).one_or_none()`.

## Sessions and the unit of work
A `Session` tracks loaded objects (identity map) and flushes changes in order at commit. Use one session per request or unit of work, typically created by a dependency or context manager. With async (`AsyncSession`, `asyncpg`), lazy loading raises errors because implicit I/O can't happen on attribute access, so load relationships explicitly with `selectinload` / `joinedload`, or use `AsyncAttrs` with `await obj.awaitable_attrs.orders`. `expire_on_commit=False` avoids reloads after commit in async apps.

## Loading strategies
`selectinload` (a second `IN` query, best for collections), `joinedload` (JOIN, best for many-to-one), `raiseload("*")` to forbid accidental lazy loads. These are the SQLAlchemy answers to N+1.

## Core vs ORM
SQLAlchemy Core builds SQL expressions without objects, which is efficient for bulk operations and reporting. Bulk inserts with `session.execute(insert(User), list_of_dicts)` use efficient executemany.

## Connection pooling
The engine maintains a pool (`pool_size`, `max_overflow`, `pool_pre_ping=True` to detect dead connections, `pool_recycle`). With multiple workers, total connections = workers × (pool_size + overflow).

## Alembic migrations
`alembic revision --autogenerate -m "add orders"` compares models to the database; always review the generated script (it misses some changes, like renames). `alembic upgrade head` applies migrations; run them as a separate deployment step, not on every app start with many replicas.

## Interview questions
- Why does lazy loading fail with `AsyncSession`?
- `selectinload` vs `joinedload`?
- How do you size connection pools for 8 Gunicorn workers?
