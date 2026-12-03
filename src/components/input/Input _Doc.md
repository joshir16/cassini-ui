# Input

Accessible, themeable text input primitive built with **CVA** for sizing and native **`aria-invalid`** styling for form validation states.

## Props & Variants

Extends all native `<input>` attributes (`Omit<ComponentProps<"input">, "size">`), including `ref`.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `"default"` | `"default"` | Base border style mapped to `grid-border`. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Controls height, horizontal padding, and font size. |
| `type` | `HTMLInputTypeAttribute` | `"text"` | Native input type (`"email"`, `"number"`, `"password"`, etc.). |
| `aria-invalid` | `boolean` | `undefined` | Triggers danger border and focus ring automatically. |

## Usage Examples

### Basic & Sizes

```tsx
<Input placeholder="Cabin name" />
<Input type="number" size="sm" placeholder="Max capacity" />
<Input type="email" size="lg" placeholder="guest@example.com" />
```

### Error State (Form Validation)

```tsx
<Input
  aria-invalid={Boolean(errors.name)}
  placeholder="Cabin name"
  {...register("name", { required: true })}
/>
```

## Architecture Pseudocode

```text
Input({ variant, size, type = "text", className, ...props }):
  1. Compute classes: cn(inputVariants({ variant, size }), className)
  2. Render <input type={type} className={classes} {...props} />
```

## Key Decisions & Gotchas

* **Omitting native `size`:** Native `<input>` has an HTML `size` attribute (`number`). `Omit<ComponentProps<"input">, "size">` removes it so TypeScript doesn't clash with CVA's `"sm" | "md" | "lg"` variant.
* **Error state via `aria-invalid`:** Instead of a separate `variant="error"` prop, error styling (`aria-invalid:border-grid-danger`) is tied directly to the ARIA attribute—keeping visual state and screen-reader state guaranteed in sync.
* **React 19 `ref`:** Forwarded automatically inside `...props` via `ComponentProps<"input">`, so `react-hook-form`'s `{...register(...)}` works out of the box without `forwardRef`.