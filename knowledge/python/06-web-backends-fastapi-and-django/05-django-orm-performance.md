# Web Backends: FastAPI and Django — Django ORM performance and N+1 queries

## The N+1 problem
```python
for order in Order.objects.all():
    print(order.customer.name)   # one extra query per order
```
`select_related("customer")` follows foreign keys and one-to-one relations with a SQL JOIN in the same query. `prefetch_related("items")` handles many-to-many and reverse foreign keys with one extra query per relation, joined in Python. `Prefetch("items", queryset=Item.objects.filter(active=True))` customizes the prefetch.

## Detecting problems
Django Debug Toolbar shows queries per request; `django.db.connection.queries` (with `DEBUG=True`), `assertNumQueries` in tests, `nplusone` or `django-zen-queries` to fail on lazy loads, and `QuerySet.explain()` to see database plans.

## Fetch less data
`only("id", "name")` and `defer("big_text")` limit columns; `values()` and `values_list(flat=True)` return dicts or tuples without model instances; `iterator(chunk_size=2000)` streams large result sets without caching them all. Use `exists()` instead of `count()` or truthiness for existence checks, and `count()` instead of `len(qs)`.

## Write efficiently
`bulk_create` and `bulk_update` batch inserts and updates, `update()` with `F` expressions avoids loading rows, and `delete()` on a queryset removes rows in bulk (but still handles cascades in Python). Avoid `save()` inside loops over thousands of rows.

## Indexes and database work
Add indexes for common filters and orderings (`Meta.indexes`, `db_index=True`), use composite and partial indexes (`condition=Q(...)`), and push aggregation to SQL with `annotate`. Connection persistence (`CONN_MAX_AGE`) or PgBouncer avoids reconnect overhead; Django 5.1 added native PostgreSQL connection pooling.

## Caching
Per-view caching, template fragment caching, and the low-level cache API with Redis. Cache invalidation should be tied to writes (signals or explicit calls).

## Interview questions
- `select_related` vs `prefetch_related`?
- How do you find N+1 queries before production?
- How would you export a million rows without running out of memory?
