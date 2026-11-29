# React with TypeScript: Typing hooks

## useState
Inference works from the initial value: `useState(0)` is `number`. Provide the type when the initial value doesn't show it: `useState<User | null>(null)`, `useState<string[]>([])`. For complex state, a discriminated union (`{ status: "loading" } | { status: "ready"; data: T }`) beats several independent booleans.

## useReducer
```tsx
type Action = { type: "add"; item: Item } | { type: "remove"; id: string } | { type: "clear" };
function reducer(state: Item[], action: Action): Item[] {
  switch (action.type) {
    case "add": return [...state, action.item];
    case "remove": return state.filter(i => i.id !== action.id);
    case "clear": return [];
  }
}
const [items, dispatch] = useReducer(reducer, []);
```
The action union types `dispatch` precisely, and exhaustive switches catch unhandled actions.

## useRef
Two uses: DOM refs (`useRef<HTMLInputElement>(null)`, then `ref.current?.focus()`), and mutable instance values that don't trigger re-renders (`useRef<number | undefined>(undefined)` for timer IDs). React 19 types require an argument for `useRef`.

## useContext
```tsx
const AuthContext = createContext<AuthValue | null>(null);
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
```
A custom hook with a runtime check avoids `null` checks everywhere and avoids lying with a fake default value. React 19 also allows `use(AuthContext)`, which can be called conditionally.

## Custom hooks
Return tuples with `as const` (`return [value, setValue] as const`) so the tuple types are preserved, or return objects for more than two values. Generic hooks (`useLocalStorage<T>(key, initial: T)`) relate input and output types.

## Event handler types
`React.ChangeEvent<HTMLInputElement>`, `React.FormEvent<HTMLFormElement>`, `React.KeyboardEvent`, `React.MouseEvent<HTMLButtonElement>`. Inline handlers infer types automatically: `onChange={e => setName(e.target.value)}`.

## Interview questions
- How do you type a context that must be provided?
- Why might `useState(null)` cause type errors later?
- How do you type a reducer's actions?
