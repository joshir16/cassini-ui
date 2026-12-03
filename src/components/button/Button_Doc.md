# Button

Accessible, themeable button primitive built with **CVA** for variant/size styling and Radix **Slot** (`asChild`) for polymorphic rendering.

---

## Props & Variants

Extends all native `<button>` attributes (`ComponentProps<"button">`), including `ref`.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "danger" \| "link"` | `"primary"` | Visual style mapped to `grid-*` theme tokens. |
| `size` | `"sm" \| "md" \| "lg" \| "icon-sm" \| "icon" \| "icon-lg"` | `"md"` | Height, padding, font size, and default SVG icon size. |
| `asChild` | `boolean` | `false` | Merges button styles and props onto its child element via `Slot`. |

---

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

---

## Architecture Pseudocode

```text
Button({ variant, size, asChild = false, className, ref, ...props }):
  1. Resolve element: Comp = asChild ? Radix.Slot : "button"
  2. Compute classes: cn(buttonVariants({ variant, size, className }))
  3. Render <Comp ref={ref} className={classes} {...props} />
```

---

## Key Decisions & Gotchas

- **Polymorphism via `Slot`:** When `asChild` is `true`, `Slot` clones the single child element and merges `className`, `ref`, and event handlers—avoiding invalid nested interactive elements like `<button><a /></button>`.
- **Smart SVG sizing:** `[&_svg:not([class*='size-'])]:size-*` automatically sizes icons to match the button's `size`, while still letting you override a specific icon with a `size-*` class.
- **Primary hover visibility:** `primary` pairs `hover:bg-grid-primary-hover` with an offset outline (`hover:outline-2 hover:outline-offset-2`) so near-black default themes still show a clear hover state without layout shift.
- **React 19 `ref`:** `ref` is accepted directly as a prop via `ComponentProps<"button">`—no `forwardRef` wrapper required.