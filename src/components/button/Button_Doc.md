# Button

Accessible, themeable button primitive built with **CVA** for variant/size styling and Radix **Slot** (`asChild`) for polymorphic rendering.

```tsx
import { Button } from "grid-ui";
```

## Usage Examples

### Basic & Variants

```tsx
<Button>Save changes</Button>
<Button variant="outline" size="sm">Cancel</Button>
<Button variant="danger">Delete cabin</Button>
```

### Icon Button

```tsx
<Button variant="ghost" size="icon" aria-label="Edit cabin">
  <PencilIcon />
</Button>
```

### Polymorphic (`asChild`)

```tsx
<Button asChild variant="link">
  <Link to="/bookings">View all bookings</Link>
</Button>
```

## Props & Variants

Extends all native `<button>` attributes (`ComponentProps<"button">`), including `ref`.

| Prop      | Type                                                                     | Default     | Description                                                                      |
| :-------- | :----------------------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------- |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "danger" \| "link"` | `"primary"` | Visual style mapped to `grid-*` theme tokens.                                    |
| `size`    | `"sm" \| "md" \| "lg" \| "icon-sm" \| "icon" \| "icon-lg"`               | `"md"`      | Height, padding, font size, and default SVG icon size.                           |
| `asChild` | `boolean`                                                                | `false`     | Merges button styles, `ref`, and props onto its single child element via `Slot`. |

## Accessibility & Theme Tokens

- **Keyboard & Focus:** Native `<button>` semantics (`Enter` / `Space` activation) with `focus-visible:ring-2` for keyboard-only focus rings.
- **Icon-Only Buttons:** Always pass `aria-label` when using `size="icon*"` without visible text.
- **Disabled State:** Uses `disabled:pointer-events-none disabled:opacity-50`.
- **Theme Tokens Used:** `--grid-primary`, `--grid-primary-fg`, `--grid-primary-hover`, `--grid-muted`, `--grid-muted-hover`, `--grid-fg`, `--grid-border`, `--grid-surface`, `--grid-surface-fg`, `--grid-danger`, `--grid-danger-fg`, `--grid-danger-hover`, `--grid-ring`.

---

## Under the Hood

### Files & Responsibilities

- **`Button.tsx`**: Defines `buttonVariants` (CVA), `ButtonProps`, and the `Button` component.

### Mental Model & Lifecycle

1. **Element Resolution:** Checks `asChild`. If `true`, renders Radix `Slot` instead of `"button"`.
2. **Class Merging:** Computes variant + size classes via `buttonVariants({ variant, size, className })` and merges them with `cn()` (Tailwind Merge) so consumer overrides win cleanly.
3. **Prop Forwarding:** Passes `ref` and remaining native button props directly to `Comp`.

### Annotated Pseudocode

```text
Button({ variant, size, asChild = false, className, ref, ...props }):
  1. Comp = asChild ? Radix.Slot : "button"
  2. classes = cn(buttonVariants({ variant, size, className }))
  3. return <Comp ref={ref} className={classes} {...props} />
```

### Why It's Built This Way (Gotchas)

- **Polymorphism via `Slot`:** When `asChild` is `true`, `Slot` clones the single child element and merges `className`, `ref`, and event handlers—avoiding invalid nested interactive HTML like `<button><a /></button>`. Note: `Slot` requires a single valid React element child.
- **Smart SVG Sizing:** `[&_svg:not([class*='size-'])]:size-*` automatically scales icons to match the button's `size`, while still letting you override a specific icon with a `size-*` class.
- **Primary Hover Visibility:** `primary` pairs `hover:bg-grid-primary-hover` with an offset outline (`hover:outline-2 hover:outline-offset-2 hover:outline-grid-primary/40`) so near-black default themes still show a crisp hover state without layout shift.
- **React 19 `ref`:** `ref` is accepted directly as a prop via `ComponentProps<"button">`—no `forwardRef` wrapper required.
