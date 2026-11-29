# Node.js Backend Development: Databases, ORMs and query builders

## Options
- **Prisma:** schema file → generated, fully typed client; migrations; great developer experience. Watch for N+1 patterns (use `include` / `select` wisely) and very complex queries that need raw SQL (`$queryRaw` with tagged templates to stay parameterized).
- **Drizzle:** TypeScript-first schema with SQL-like query building and strong inference, lightweight with no code generation step.
- **Kysely:** a type-safe query builder close to SQL.
- **TypeORM / MikroORM:** decorator-based ORMs with entities and unit-of-work (MikroORM), common in NestJS projects.
- **Raw drivers:** `pg`, `mysql2`, `better-sqlite3`, the MongoDB driver.

## SQL injection
Never interpolate user input into SQL strings. Use parameterized queries (`pool.query("SELECT * FROM users WHERE id = $1", [id])`) or builders that parameterize automatically. Be careful with raw query helpers that accept plain strings.

## Connection pooling
Create one pool per process at startup (`new Pool({ max: 10 })`) and reuse it. Total connections = replicas × pool size, so keep it below the database limit, or put PgBouncer or RDS Proxy in front. Serverless functions need special care (external poolers or HTTP-based drivers such as Neon's or PlanetScale's), since each instance opens its own connections.

## Transactions
Group related writes (`prisma.$transaction(async tx => ...)`, `db.transaction()` in Drizzle or Kysely). Keep transactions short, don't make HTTP calls inside them, and handle serialization or deadlock errors with retries. Prevent lost updates with optimistic concurrency (a `version` column with `UPDATE ... WHERE version = $n`) or row locks (`SELECT ... FOR UPDATE`).

## Migrations
Version-controlled, reviewed migrations run as a separate deploy step. Use expand-and-contract changes for zero-downtime deployments: add the new column, deploy code that writes both, backfill, switch reads, then drop the old column.

## Performance
Index columns used in filters and joins, check plans with `EXPLAIN ANALYZE`, select only needed columns, paginate, batch inserts, and cache hot reads in Redis with explicit invalidation.

## Interview questions
- How do you prevent SQL injection with an ORM's raw query feature?
- How many database connections will 20 pods with pool size 10 open?
- How do you deploy a column rename without downtime?
