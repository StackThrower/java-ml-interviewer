# React with TypeScript: Typing components and props

## Function components
```tsx
type ButtonProps = {
  variant?: "primary" | "secondary";
  loading?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
};
export function Button({ variant = "primary", loading = false, children, ...rest }: ButtonProps) {
  return <button className={variant} disabled={loading} {...rest}>{children}</button>;
}
```
Type props as a plain object type and annotate the parameter. `React.FC` is no longer recommended by most teams: it used to add implicit `children` and makes generics awkward. Components may return any `ReactNode` in React 18+ type definitions.

## children and ReactNode
`ReactNode` covers elements, strings, numbers, arrays, fragments, `null`, `undefined` and booleans. `ReactElement` is narrower (only JSX elements). `PropsWithChildren<P>` adds an optional `children` prop.

## Extending native elements
```tsx
type InputProps = React.ComponentPropsWithoutRef<"input"> & { label: string };
```
`ComponentProps<typeof MyComponent>` extracts another component's props. Use `ComponentPropsWithRef` when forwarding refs. In React 19, `ref` is a regular prop for function components, so `forwardRef` is no longer needed in new code.

## Discriminated props
Make invalid prop combinations impossible:
```tsx
type LinkOrButton =
  | ({ as: "a"; href: string } & React.ComponentPropsWithoutRef<"a">)
  | ({ as: "button" } & React.ComponentPropsWithoutRef<"button">);
```

## Default values and optional props
Use parameter defaults in destructuring (`defaultProps` on function components was removed in React 19). With `exactOptionalPropertyTypes`, distinguish absent props from explicit `undefined`.

## Generic components
```tsx
function Select<T>({ options, value, onChange, getLabel }: {
  options: T[]; value: T; onChange: (v: T) => void; getLabel: (v: T) => string;
}) { ... }
```
The type of `T` is inferred from `options` at the call site.

## Interview questions
- Why do many teams avoid `React.FC`?
- How do you accept all native `<button>` props in a custom component?
- How would you type props where `href` is required only for links?
