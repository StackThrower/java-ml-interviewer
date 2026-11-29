# React with TypeScript: State management choices

## Kinds of state
- **Local UI state** (open menus, input values): `useState` / `useReducer` in the component that owns it.
- **Shared UI state** (theme, current user, sidebar): lift state to the nearest common parent, or use context.
- **Server state** (data from APIs): caching, deduplication, refetching and invalidation; use TanStack Query, SWR, RTK Query, Apollo, or framework data loading. It isn't "global state" and shouldn't be copied into stores.
- **URL state** (filters, pagination, selected tab): put it in the URL (search params) so it's shareable and survives reloads.
- **Form state**: React Hook Form or TanStack Form with schema validation, or React 19 actions and `useActionState`.

## Context
Context avoids prop drilling but isn't a performance tool: every consumer re-renders when the value changes. Split contexts by update frequency, memoize provider values (`useMemo`), or pass a stable dispatch function separately from frequently changing state.

## External stores
- **Zustand:** a small hook-based store with selectors (`useStore(s => s.count)`), so components re-render only for the slices they read.
- **Redux Toolkit:** structured slices, Immer-based reducers, devtools, middleware; suits large apps with complex shared client state.
- **Jotai / Recoil-style atoms:** fine-grained atomic state.
- **XState:** explicit state machines for complex flows (checkout, wizards).
`useSyncExternalStore` is the official hook libraries use to subscribe safely under concurrent rendering.

## Typing stores
Define state and action types once; Zustand `create<State>()(set => ({...}))`, Redux Toolkit infers `RootState` and `AppDispatch` from the store (`ReturnType<typeof store.getState>`) and typed hooks (`useAppSelector`).

## Rules of thumb
Keep state as local as possible, avoid duplicating derived data, don't put server data in Redux by hand, and normalize nested collections by ID when updates are frequent.

## Interview questions
- Server state vs client state: why treat them differently?
- Why can context cause performance problems?
- When would you add Redux or Zustand?
