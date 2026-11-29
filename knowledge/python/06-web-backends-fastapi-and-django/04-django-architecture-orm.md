# Web Backends: FastAPI and Django — Django architecture and the ORM

## Architecture
Django is a batteries-included framework: ORM, migrations, admin, auth, forms, templates, sessions, caching, i18n and security middleware. It follows MTV (model, template, view). A request passes through the middleware stack, URL routing (`urls.py`), a view (function or class-based), and back through middleware. Projects are split into apps that each own their models, views and migrations.

## Models and QuerySets
```python
class Order(models.Model):
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name="orders")
    total = models.DecimalField(max_digits=10, decimal_places=2)
    created = models.DateTimeField(auto_now_add=True)
    class Meta:
        indexes = [models.Index(fields=["customer", "created"])]
```
QuerySets are lazy: no query runs until iteration, slicing with a step, `len`, `list`, `bool`, or evaluation in a template. They're chainable (`filter`, `exclude`, `order_by`, `annotate`, `values`) and cached after the first evaluation.

## Expressions and aggregation
`F("stock") - 1` updates atomically in the database (avoiding read-modify-write races), `Q(a) | Q(b)` builds OR conditions, `annotate(n=Count("orders"))` and `aggregate(Sum("total"))` compute in SQL, and `Subquery`/`OuterRef` express correlated subqueries. `update()` and `bulk_create()` perform set-based writes but skip `save()` and signals.

## Migrations
`makemigrations` generates migration files from model changes; `migrate` applies them. Review them, keep them in version control, and for large tables use backwards-compatible steps (add nullable column, backfill, then add constraints) to avoid long locks. Data migrations use `RunPython`.

## Transactions
`ATOMIC_REQUESTS` or `transaction.atomic()` blocks (nestable via savepoints). `select_for_update()` locks rows. `transaction.on_commit(fn)` runs code (like sending a Celery task) only after a successful commit.

## Interview questions
- When does a QuerySet hit the database?
- How do you increment a counter safely in Django?
- How would you add a non-null column to a huge table?
