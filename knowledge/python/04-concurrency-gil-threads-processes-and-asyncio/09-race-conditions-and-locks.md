# Concurrency: GIL, Threads, Processes and asyncio — Race conditions and thread safety

## Races despite the GIL
The interpreter can switch threads between any two bytecode instructions. `count += 1` compiles to load, add, and store, so two threads can read the same old value and one increment is lost. Check-then-act sequences (`if key not in cache: cache[key] = compute()`) race the same way.

## Fixes
```python
lock = threading.Lock()
with lock:
    count += 1
```
Keep critical sections small and never do slow I/O while holding a lock if you can avoid it. Use `queue.Queue` to hand off work instead of sharing mutable structures. Use immutable data or per-thread data (`threading.local`).

## Deadlocks
Two threads acquiring locks in different orders can deadlock. Use a consistent lock order, `lock.acquire(timeout=...)`, or a single coarser lock. `RLock` prevents self-deadlock when the same thread re-enters. `faulthandler.dump_traceback_later` or `py-spy dump` shows where threads are stuck.

## asyncio races
Code between two `await`s runs atomically with respect to other coroutines, but state can change across an `await`:
```python
if user.balance >= amount:
    await charge_card(...)   # another task may run here
    user.balance -= amount
```
Protect such sequences with `asyncio.Lock`, or move the invariant into the database with transactions and conditional updates.

## Multiprocess and distributed races
Processes share data through files, databases or caches, where races are the same problem at a larger scale: use database transactions, `SELECT ... FOR UPDATE`, atomic operations (`UPDATE ... SET n = n + 1`), Redis `INCR`, or distributed locks with care (leases and fencing tokens).

## Testing concurrency
Races are timing-dependent. Stress tests with many threads, sleep injection, and tools like free-threaded builds with ThreadSanitizer help surface them.

## Interview questions
- Show a race condition in Python and fix it.
- Can asyncio code have race conditions?
- How would you safely increment a counter across processes?
