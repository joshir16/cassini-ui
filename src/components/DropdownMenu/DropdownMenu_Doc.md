# DropdownMenu

Anchored action menu built with the **Compound Component** pattern, **React Context**, **`createPortal`**, **CVA**, and Radix **Slot** (`asChild`). Handles viewport-aware positioning, auto-flipping, and controlled or uncontrolled open state.

```tsx
import { DropdownMenu } from "grid-ui";
```

## Usage Examples

### 1. Basic Action Menu (Uncontrolled + `asChild`)

```tsx
<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="ghost" size="icon" aria-label="Cabin actions">
      <MoreVerticalIcon />
    </Button>
  </DropdownMenu.Trigger>

  <DropdownMenu.Content align="end">
    <DropdownMenu.Label>Actions</DropdownMenu.Label>
    <DropdownMenu.Item onClick={handleDuplicate}>
      <CopyIcon /> Duplicate
    </DropdownMenu.Item>
    <DropdownMenu.Item onClick={handleEdit}>
      <PencilIcon /> Edit
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item variant="danger" onClick={handleDelete}>
      <TrashIcon /> Delete
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

### 2. Controlled Mode

```tsx
const [open, setOpen] = useState(false);

<DropdownMenu open={open} onOpenChange={setOpen}>
  <DropdownMenu.Trigger asChild>
    <Button variant="outline">Options</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content size="sm" sideOffset={8}>
    <DropdownMenu.Item inset>Profile</DropdownMenu.Item>
    <DropdownMenu.Item variant="warning" inset>Archive</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

## Props & Sub-Components

### `DropdownMenu` (Root)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `open` | `boolean` | `undefined` | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Initial open state for uncontrolled usage. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Fires whenever open state changes (both modes). |

### `DropdownMenu.Content`

Extends `ComponentProps<"div">`.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Sets minimum menu width (`min-w-36`, `min-w-48`, `min-w-60`) and base text size. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Horizontal alignment relative to the trigger. |
| `sideOffset` | `number` | `4` | Pixel gap between the trigger and the menu. |

### `DropdownMenu.Item`

Extends `ComponentProps<"button">`.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `"default" \| "warning" \| "danger"` | `"default"` | Visual intent for standard, cautionary, or destructive actions. |
| `inset` | `boolean` | `false` | Adds left padding (`pl-8`) to align text-only items with items that have leading icons. |
| `asChild` | `boolean` | `false` | Merges item styles and close behavior onto its child element via `Slot`. |

### Other Sub-Components

* **`DropdownMenu.Trigger`**: Extends `ComponentProps<"button">` + `asChild?: boolean`. Toggles the menu and captures `triggerRef` for positioning.
* **`DropdownMenu.Label`**: Extends `ComponentProps<"div">`. Non-interactive section heading.
* **`DropdownMenu.Separator`**: Extends `ComponentProps<"div">`. Horizontal divider with `role="separator"`.

## Accessibility & Theme Tokens

* **ARIA Wiring:** `DropdownMenu.Trigger` sets `aria-expanded={isOpen}`. `DropdownMenu.Separator` renders `role="separator"`.
* **Keyboard & Dismissal:** Closes on `Escape` key, clicking outside both the menu and trigger, or clicking any `DropdownMenu.Item`.
* **Known Gaps:** `role="menu"` / `role="menuitem"`, `aria-haspopup="menu"`, arrow-key roving focus, and returning focus to the trigger on close are not yet implemented.
* **Theme Tokens Used:** `--grid-border`, `--grid-surface`, `--grid-fg`, `--grid-muted`, `--grid-muted-fg`, `--grid-danger` (plus Tailwind `amber-*` utilities for the `warning` item variant).

---

## Under the Hood

### Files & Responsibilities

* **`DropdownMenuContext.ts`**: Defines `DropdownContextValues` (`isOpen`, `setIsOpen`, `triggerRef`) and `useDropdownMenuContext()`, which throws if used outside `<DropdownMenu>`.
* **`DropdownMenu.variants.ts`**: Holds CVA definitions for `dropdownContentVariants` (floating panel sizing/surface) and `dropdownItemVariants` (item intent, `inset` alignment, SVG sizing).
* **`DropdownMenu.tsx`**: Implements `DropdownMenuRoot`, `Trigger`, `Content` (portal, positioning, outside-click/Escape listeners), `Item`, `Label`, and `Separator`.

### Mental Model & Lifecycle

1. **State & Anchor (`DropdownMenuRoot`):**
   * Resolves `isOpen` from `parentOpen` (controlled) or `internalOpen` (uncontrolled), and creates `triggerRef` so `Content` knows where the trigger sits in the viewport.
2. **Toggling (`DropdownMenu.Trigger`):**
   * Attaches `triggerRef.current = node` via a callback ref and toggles `setIsOpen(!isOpen)` on click.
3. **Portaling & Positioning (`DropdownMenu.Content`):**
   * Returns `null` when closed; otherwise portals into `document.body` with `fixed top-0 left-0`.
   * Before the browser paints (`useLayoutEffect`), measures `triggerRef` and `contentRef` via `getBoundingClientRect()`, computes `left` (clamped inside the viewport with `8px` padding) and `top` (flipping above the trigger if bottom space is insufficient), and writes directly to `contentEl.style`.
   * Re-runs `updatePosition` on `window` `resize` and capture-phase `scroll`.
4. **Dismissal:**
   * A `useEffect` listens to `document` `mousedown` (closing only if the target is outside both `contentRef` and `triggerRef`) and `keydown` (`Escape`).
   * Clicking any `DropdownMenu.Item` runs the consumer's `onClick`, then calls `setIsOpen(false)`.

### Annotated Pseudocode

```text
// 1. CONTEXT (DropdownMenuContext.ts)
Context = createContext<{ isOpen, setIsOpen, triggerRef } | null>(null)

// 2. ROOT (controlled/uncontrolled state + shared triggerRef)
DropdownMenuRoot({ open, defaultOpen = false, onOpenChange, children }):
  [internalOpen, setInternalOpen] = useState(defaultOpen)
  triggerRef = useRef(null)

  isControlled = open !== undefined
  isOpen = isControlled ? open : internalOpen

  setIsOpen(next):
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)

  provide Context { isOpen, setIsOpen, triggerRef }

// 3. TRIGGER (stores DOM anchor + toggles menu)
DropdownMenuTrigger({ asChild = false, onClick, ...props }):
  { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext()
  Comp = asChild ? Radix.Slot : "button"

  render <Comp
    type={!asChild ? "button" : undefined}
    aria-expanded={isOpen}
    onClick={(e) => { onClick?.(e); setIsOpen(!isOpen) }}
    ref={(node) => { triggerRef.current = node }}
    {...props}
  />

// 4. CONTENT (portal + sync positioning + outside click/Escape)
DropdownMenuContent({ size, align = "start", sideOffset = 4, children }):
  { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext()
  contentRef = useRef(null)

  // Effect A: Measure & position before paint
  useLayoutEffect([isOpen, align, sideOffset]):
    if (!isOpen) return
    updatePosition():
      triggerRect = triggerRef.current.getBoundingClientRect()
      contentRect = contentRef.current.getBoundingClientRect()

      // Horizontal alignment + viewport clamp (8px padding)
      left = align === "center" ? triggerCenter - contentWidth/2
           : align === "end"    ? triggerRect.right - contentWidth
           : triggerRect.left
      left = clamp(left, 8, window.innerWidth - contentWidth - 8)

      // Vertical flip if below overflows and above has more room
      spaceBelow = window.innerHeight - triggerRect.bottom - sideOffset
      spaceAbove = triggerRect.top - sideOffset
      placeAbove = spaceBelow < contentRect.height && spaceAbove > spaceBelow
      top = placeAbove
        ? max(8, triggerRect.top - contentRect.height - sideOffset)
        : triggerRect.bottom + sideOffset

      contentRef.current.style.top = `${top}px`
      contentRef.current.style.left = `${left}px`

    updatePosition()
    listen("resize", updatePosition)
    listen("scroll", updatePosition, capture = true)
    return cleanup listeners

  // Effect B: Outside click & Escape
  useEffect([isOpen]):
    if (!isOpen) return
    onMouseDown(e):
      if (!contentRef.contains(e.target) && !triggerRef.contains(e.target)):
        setIsOpen(false)
    onKeyDown(e):
      if (e.key === "Escape") setIsOpen(false)
    listen(document, "mousedown", onMouseDown)
    listen(document, "keydown", onKeyDown)
    return cleanup listeners

  if (!isOpen) return null
  return createPortal(<div ref={contentRef}>{children}</div>, document.body)

// 5. ITEM (runs action + closes menu)
DropdownMenuItem({ asChild, variant, inset, onClick, ...props }):
  { setIsOpen } = useDropdownMenuContext()
  Comp = asChild ? Radix.Slot : "button"
  render <Comp onClick={(e) => { onClick?.(e); setIsOpen(false) }} {...props} />
```

### Why It's Built This Way (Gotchas)

* **`useLayoutEffect` + Direct DOM Style Mutation:** Positioning writes `top` and `left` directly to `contentEl.style` inside `useLayoutEffect` instead of storing coordinates in `useState`. This avoids a visible 1-frame flash at `(0, 0)` and prevents React re-renders during scroll/resize.
* **Capture-Phase Scroll Listener (`true`):** `scroll` events do not bubble. Passing `true` to `window.addEventListener("scroll", updatePosition, true)` catches scrolls inside nested overflow containers (like a scrollable table wrapper), keeping the menu glued to its trigger.
* **Excluding `triggerRef` in Outside-Click Check:** Without `!clickedTrigger`, clicking the open trigger would fire `mousedown` (closing the menu), immediately followed by the trigger's `onClick` (re-opening it).
* **Callback Ref on `Trigger`:** Using `ref={(node) => { triggerRef.current = node; }}` avoids TypeScript ref-object variance issues when `Comp` is `Slot | "button"`.