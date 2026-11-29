# React with TypeScript: Rendering, reconciliation and keys

## The render model
A component re-renders when its state changes, its parent re-renders, or a context it uses changes. Rendering calls the component function to produce a new element tree; React diffs it against the previous tree (reconciliation) and commits only the differences to the DOM. Rendering must be pure: no side effects, no mutation of props or state during render. Strict Mode intentionally double-invokes renders and effects in development to expose impurities.

## Reconciliation heuristics
Elements of a different type at the same position cause the old subtree to unmount and a new one to mount (losing state). Same type means React updates props and keeps state. Components defined inside other components get a new type every render, which remounts them each time, a common bug.

## Keys
In lists, `key` identifies items across renders. Use stable unique IDs. Index keys break when items are inserted, removed or reordered: state (input values, focus) attaches to the wrong item. Changing a component's `key` deliberately resets its state (for example, `<Profile key={userId} />`).

## Batching
React 18 batches state updates automatically, including in promises and timeouts, so several `setState` calls cause one render. State updates are not immediate: reading state right after setting it gives the old value. Use functional updates when the next state depends on the previous one: `setCount(c => c + 1)`.

## Concurrent rendering
React 18+ can interrupt and prioritize renders. `useTransition` marks updates as non-urgent (filtering a big list while typing stays responsive), and `useDeferredValue` renders with a lagging value. Suspense shows fallbacks while code or data loads.

## React Compiler
React Compiler (stable in 2025) automatically memoizes components and values at build time, reducing the need for manual `useMemo`, `useCallback` and `React.memo`, provided components follow the rules of React.

## Interview questions
- When does a component re-render?
- Why are array indexes bad keys?
- What happens if you define a component inside another component?
