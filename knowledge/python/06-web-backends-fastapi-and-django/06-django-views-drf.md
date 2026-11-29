# Web Backends: FastAPI and Django — Django views and Django REST Framework

## Views
Function-based views are simple and explicit. Class-based views (`ListView`, `DetailView`, `FormView`) reuse behavior through mixins and method overrides (`get_queryset`, `get_context_data`). Async views (`async def`) are supported since Django 3.1, but the ORM's async API (`aget`, `afilter` iteration, `acreate`) still runs queries in a thread under the hood, and some parts remain sync-only (wrap with `sync_to_async`).

## Django REST Framework (DRF)
The de facto toolkit for REST APIs in Django:
- **Serializers** convert models to JSON and validate input (`ModelSerializer`, `validate_<field>`, `validate`). Nested serializers can cause N+1 queries, so pair them with `select_related` / `prefetch_related` in the view's queryset.
- **Views:** `APIView`, generic views (`ListCreateAPIView`) and `ViewSet`s with routers that generate URL patterns.
- **Authentication:** session, token, or JWT (via `djangorestframework-simplejwt`).
- **Permissions:** `IsAuthenticated`, custom `has_permission` / `has_object_permission`.
- **Throttling**, **pagination** (page-number, limit-offset, cursor for large or changing data sets), **filtering** (`django-filter`), and schema generation (`drf-spectacular`).

## Django Ninja
A FastAPI-style alternative on top of Django, using Pydantic schemas and type hints with automatic OpenAPI.

## Choosing Django vs FastAPI
Django suits data-heavy products that benefit from the admin, ORM, auth and migrations out of the box (CRUD apps, content sites, internal tools). FastAPI suits API-only microservices, async-heavy I/O, ML model serving, and teams that want to compose their own stack (SQLAlchemy, Alembic). Both scale well when the database is used properly.

## Interview questions
- Where would you put business logic in a Django or DRF app?
- How do serializers cause N+1 queries?
- Why choose cursor pagination?
