# Spring and Spring Boot: @Transactional in depth

## How it works
A proxy around the bean starts a transaction before the method (via a `PlatformTransactionManager`, such as `JpaTransactionManager`), binds the connection or `EntityManager` to the current thread, and commits or rolls back afterwards.

## Rollback rules
By default, rollback happens on unchecked exceptions (`RuntimeException`, `Error`), but not on checked exceptions, which commit. Change with `rollbackFor = Exception.class`. Catching an exception inside the method and not rethrowing means the transaction commits. If an inner `REQUIRED` method throws and marks the transaction rollback-only, the outer method that catches it gets `UnexpectedRollbackException` at commit.

## Propagation
`REQUIRED` (default: join or create), `REQUIRES_NEW` (suspend the current transaction and start an independent one, used for audit logs that must persist even if the outer fails; it needs a second connection, so watch pool exhaustion), `NESTED` (savepoint within the same transaction), `SUPPORTS`, `MANDATORY`, `NOT_SUPPORTED`, `NEVER`.

## Isolation
`READ_COMMITTED` (PostgreSQL default), `REPEATABLE_READ` (MySQL InnoDB default), `SERIALIZABLE`. Anomalies: dirty reads, non-repeatable reads, phantom reads, lost updates. For lost updates, use optimistic locking (`@Version`) or `SELECT ... FOR UPDATE` (`@Lock(PESSIMISTIC_WRITE)`).

## readOnly
`@Transactional(readOnly = true)` lets Hibernate skip dirty checking and flushes and can route to read replicas. Putting it at class level with write methods overriding it is a common pattern.

## Pitfalls
Self-invocation bypasses the proxy; private methods aren't transactional; long transactions that call remote services hold database connections and locks, so do HTTP calls outside the transaction; `@Async` methods run in another thread and don't share the caller's transaction; to send events or messages after commit, use `@TransactionalEventListener(phase = AFTER_COMMIT)` or the outbox pattern.

## Interview questions
- Does a checked exception roll back a transaction?
- When would you use `REQUIRES_NEW`?
- How do you prevent lost updates?
