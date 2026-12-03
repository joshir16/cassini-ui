# Input

Accessible, themeable text input primitive built with **CVA** for sizing and native **`aria-invalid`** styling for form validation states.

```tsx
import { Input } from "grid-ui";
```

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

## Props & Variants

Extends all native `<input>` attributes (`Omit<ComponentProps<"input">, "size">`), including `ref`.

| Prop           | Type                     | Default     | Description                                                    |
| :------------- | :----------------------- | :---------- | :------------------------------------------------------------- |
| `variant`      | `"default"`              | `"default"` | Base border style mapped to `grid-border`.                     |
| `size`         | `"sm" \| "md" \| "lg"`   | `"md"`      | Controls height, horizontal padding, and font size.            |
| `type`         | `HTMLInputTypeAttribute` | `"text"`    | Native input type (`"email"`, `"number"`, `"password"`, etc.). |
| `aria-invalid` | `boolean`                | `undefined` | Automatically applies danger border and danger focus ring.     |

## Accessibility & Theme Tokens

- **Validation State:** Driven directly by `aria-invalid` (`aria-invalid:border-grid-danger aria-invalid:focus-visible:ring-grid-danger`) so visual state and screen-reader state stay in sync.
- **Focus & Disabled:** Uses `focus-visible:ring-2` and `disabled:cursor-not-allowed disabled:opacity-50`.
- **Theme Tokens Used:** `--grid-surface`, `--grid-fg`, `--grid-muted-fg`, `--grid-border`, `--grid-ring`, `--grid-danger`.

---

## Under the Hood

### Files & Responsibilities

- **`Input.tsx`**: Defines `inputVariants` (CVA), `InputProps`, and the `Input` component.

### Mental Model & Lifecycle

1. **Class Merging:** Computes size and variant classes via `inputVariants({ variant, size })` and merges consumer `className` with `cn()`.
2. **Native Forwarding:** Renders a native `<input>` with `type` defaulting to `"text"` and spreads all remaining props (including `ref`, `aria-invalid`, and form handlers).

### Annotated Pseudocode

```text
Input({ variant, size, type = "text", className, ...props }):
  1. classes = cn(inputVariants({ variant, size }), className)
  2. return <input type={type} className={classes} {...props} />
```

### Why It's Built This Way (Gotchas)

- **Omitting Native `size`:** Native `<input>` has an HTML `size` attribute (`number` of characters). `Omit<ComponentProps<"input">, "size">` removes it so TypeScript doesn't clash with CVA's `"sm" | "md" | "lg"` variant.
- **No `error` Prop:** Styling errors via `aria-invalid` instead of a custom `error` prop forces accessible markup and keeps the API surface minimal.
- **React 19 `ref`:** Forwarded automatically inside `...props` via `ComponentProps<"input">`, so `react-hook-form`'s `{...register(...)}` works out of the box without `forwardRef`.
