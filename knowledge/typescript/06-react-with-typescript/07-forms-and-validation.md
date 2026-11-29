# React with TypeScript: Forms and validation

## Controlled vs uncontrolled
Controlled inputs keep the value in React state (`value` + `onChange`), which suits instant validation and dependent fields but re-renders on every keystroke. Uncontrolled inputs keep the value in the DOM (`defaultValue`, read via refs or `FormData` on submit), which is simpler and faster for large forms.

## React Hook Form with zod
```tsx
const Schema = z.object({ email: z.string().email(), age: z.coerce.number().int().min(18) });
type FormValues = z.infer<typeof Schema>;

const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<FormValues>({ resolver: zodResolver(Schema) });

<form onSubmit={handleSubmit(async values => { await api.save(values); })}>
  <input {...register("email")} aria-invalid={!!errors.email} />
  {errors.email && <p role="alert">{errors.email.message}</p>}
</form>
```
It uses uncontrolled inputs for performance, and the schema provides both the types and the validation. The same schema can validate on the server.

## React 19 actions
`<form action={saveAction}>` with `useActionState` (pending state, returned errors) and `useFormStatus` in child buttons. With frameworks that support server actions, the form posts directly to server code and works before JavaScript loads (progressive enhancement). `useOptimistic` shows optimistic updates while the action runs.

## Validation strategy
Validate on the client for fast feedback and always again on the server, which is the source of truth. Show field-level errors from the server too (map an error response to `setError`). Validate on blur or submit rather than every keystroke for most fields.

## Accessibility
Associate labels with inputs (`<label htmlFor>` or wrapping), use `aria-invalid` and `aria-describedby` for error messages, move focus to the first invalid field on submit, and don't rely on color alone.

## Typing events
`onSubmit={(e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = new FormData(e.currentTarget); }}`. `FormData.get` returns `FormDataEntryValue | null`, so parse it with a schema.

## Interview questions
- Controlled vs uncontrolled inputs: trade-offs?
- How do you share validation between client and server?
- How do you show server-side validation errors next to fields?
