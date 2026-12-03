# Modal

Accessible dialog built with the **Compound Component** pattern, **React Context**, **`createPortal`**, **CVA**, and Radix **Slot** (`asChild`). Supports both controlled and uncontrolled open state.

```tsx
import { Modal } from "grid-ui";
```

## Usage Examples

### 1. Basic (Uncontrolled + `asChild`)

```tsx
<Modal>
  <Modal.Trigger asChild>
    <Button>Add new cabin</Button>
  </Modal.Trigger>

  <Modal.Content size="lg" variant="blur">
    <Modal.Header>
      <Modal.Title>Create Cabin</Modal.Title>
      <Modal.Close asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Close">
          ✕
        </Button>
      </Modal.Close>
    </Modal.Header>

    <Modal.Body>
      <Modal.Description>Fill in the cabin details below.</Modal.Description>
    </Modal.Body>

    <Modal.Footer>
      <Modal.Close asChild>
        <Button variant="outline">Cancel</Button>
      </Modal.Close>
      <Button>Save</Button>
    </Modal.Footer>
  </Modal.Content>
</Modal>
```

### 2. Programmatic Close (`Modal.Consumer`)

```tsx
<Modal>
  <Modal.Trigger asChild>
    <Button>Edit</Button>
  </Modal.Trigger>
  <Modal.Content>
    <Modal.Body>
      <Modal.Consumer>
        {({ close }) => <CreateCabinForm onSuccess={close} />}
      </Modal.Consumer>
    </Modal.Body>
  </Modal.Content>
</Modal>
```

### 3. Controlled Mode

```tsx
const [open, setOpen] = useState(false);

<Modal open={open} onOpenChange={setOpen}>
  <Modal.Content>...</Modal.Content>
</Modal>;
```

## Props & Sub-Components

### `Modal` (Root)

| Prop           | Type                          | Default     | Description                                     |
| :------------- | :---------------------------- | :---------- | :---------------------------------------------- |
| `open`         | `boolean`                     | `undefined` | Controlled open state.                          |
| `defaultOpen`  | `boolean`                     | `false`     | Initial open state for uncontrolled usage.      |
| `onOpenChange` | `(nextOpen: boolean) => void` | `undefined` | Fires whenever open state changes (both modes). |

### `Modal.Content`

Extends `ComponentProps<"div">`.

| Prop      | Type                                     | Default | Description                                                               |
| :-------- | :--------------------------------------- | :------ | :------------------------------------------------------------------------ |
| `variant` | `"dim" \| "blur"`                        | `"dim"` | Backdrop overlay style (`bg-black/60` vs `bg-black/50 backdrop-blur-md`). |
| `size`    | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"`  | Dialog max-width (`full` uses `h-[90dvh] max-w-[95vw]`).                  |

### Sub-Component Roles

- **`Modal.Trigger` / `Modal.Close`**: Extend `ComponentProps<"button">` + `asChild?: boolean`.
- **`Modal.Header` / `Modal.Footer`**: `shrink-0` containers pinned to the top/bottom of the dialog with `border-grid-border` dividers.
- **`Modal.Body`**: `flex-1 overflow-y-auto` container so tall content scrolls internally while Header and Footer stay fixed.
- **`Modal.Title` (`<h2>`) / `Modal.Description` (`<p>`)**: Auto-wired to the dialog's `aria-labelledby` and `aria-describedby`.
- **`Modal.Consumer`**: Render-prop helper `children: ({ isOpen, close }) => ReactNode` to close an uncontrolled modal from inside a form or async callback.

## Accessibility & Theme Tokens

- **ARIA Wiring:** `Modal.Trigger` sets `aria-haspopup="dialog"` and `aria-expanded={isOpen}`. `Modal.Content` renders `role="dialog"`, `aria-modal="true"`, `aria-labelledby={titleId}`, and `aria-describedby={descriptionId}`.
- **Keyboard & Dismissal:** Closes on `Escape` key or backdrop click. Locks `document.body` scroll while open.
- **Known Gaps:** Focus trapping inside the dialog and returning focus to the trigger on close are not yet implemented.
- **Theme Tokens Used:** `--grid-border`, `--grid-surface`, `--grid-fg`, `--grid-muted-fg`.

---

## Under the Hood

### Files & Responsibilities

- **`ModalContext.ts`**: Defines `ModalContextValue` (`isOpen`, `setIsOpen`, `titleId`, `descriptionId`) and exports `useModalContext()`, which throws if any sub-component is rendered outside `<Modal>`.
- **`Modal.tsx`**: Holds CVA variants (`backdropVariants`, `modalVariants`), `ModalRoot`, all sub-components, and attaches them as static properties (`Modal.Trigger`, `Modal.Content`, etc.).

### Mental Model & Lifecycle

1. **State Ownership (`ModalRoot`):**
   - **Uncontrolled (`defaultOpen`):** Manages `ownOpen` internally via `useState`.
   - **Controlled (`open` + `onOpenChange`):** `isControlled` is `open !== undefined`. Reads `open` directly and never mutates `ownOpen`; only notifies the parent via `onOpenChange(nextOpen)`.
   - In **both** modes, `onOpenChange` is called whenever the modal requests to open or close.
2. **Opening (`Modal.Trigger`):** Calls any user-provided `onClick`, then calls `setIsOpen(true)`.
3. **Mounting (`Modal.Content`):**
   - When `isOpen` is `false` (or during SSR where `document` is undefined), returns `null`.
   - When `isOpen` becomes `true`, portals the backdrop + dialog directly into `document.body` so parent `overflow: hidden` or `z-index` stacking contexts cannot clip it.
   - Activates two `useEffect` hooks: a `window` `keydown` listener for `Escape`, and a `document.body.style.overflow = "hidden"` scroll lock.
4. **Closing:** Triggered by `Modal.Close`, `Escape`, clicking the backdrop (`e.target === e.currentTarget` on `mousedown`), or calling `close()` from `Modal.Consumer`. Unmounting cleans up the `keydown` listener and restores the previous `body` overflow.

### Annotated Pseudocode

```text
// 1. CONTEXT (ModalContext.ts)
Context = createContext<{ isOpen, setIsOpen, titleId, descriptionId } | null>(null)
useModalContext():
  ctx = useContext(Context)
  if (!ctx) throw Error("Modal sub-components must be rendered inside <Modal>.")
  return ctx

// 2. ROOT (state + ARIA IDs)
ModalRoot({ open, defaultOpen = false, onOpenChange, children }):
  [ownOpen, setOwnOpen] = useState(defaultOpen)
  titleId = useId()
  descriptionId = useId()

  isControlled = open !== undefined
  activeOpen = isControlled ? open : ownOpen

  requestOpenChange(next):
    if (!isControlled) setOwnOpen(next)   // only mutate internal state if uncontrolled
    onOpenChange?.(next)                  // always notify parent

  provide Context { isOpen: activeOpen, setIsOpen: requestOpenChange, titleId, descriptionId }

// 3. TRIGGER & CLOSE (polymorphic buttons)
ModalTrigger / ModalClose({ asChild = false, onClick, ...props }):
  { isOpen, setIsOpen } = useModalContext()
  Comp = asChild ? Radix.Slot : "button"

  handleClick(e):
    onClick?.(e)                          // preserve consumer's click handler
    setIsOpen(true | false)

  render <Comp type={asChild ? undefined : "button"} onClick={handleClick} {...props} />

// 4. CONTENT (portal + effects + backdrop)
ModalContent({ variant, size, children, ...props }):
  { isOpen, setIsOpen, titleId, descriptionId } = useModalContext()

  // Effect A: Escape key dismissal
  useEffect([isOpen]):
    if (!isOpen) return
    onKeyDown = (e) => e.key === "Escape" && setIsOpen(false)
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)

  // Effect B: Body scroll lock
  useEffect([isOpen]):
    if (!isOpen) return
    prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = prev }

  // Guard: don't render when closed or on server
  if (!isOpen || typeof document === "undefined") return null

  // Only close if mousedown started directly on the backdrop, not inside the dialog
  handleBackdropMouseDown(e):
    if (e.target === e.currentTarget) setIsOpen(false)

  return createPortal(
    <Backdrop onMouseDown={handleBackdropMouseDown} className={backdropVariants({ variant })}>
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={modalVariants({ size })}
      >
        {children}
      </Dialog>
    </Backdrop>,
    document.body
  )
```

### Why It's Built This Way (Gotchas)

- **`onMouseDown` Instead of `onClick` on Backdrop:** If a user drags to highlight text inside an input and releases the mouse outside the dialog, `onClick` would fire on the backdrop and close the modal. Checking `e.target === e.currentTarget` on `onMouseDown` prevents this.
- **`type={asChild ? undefined : "button"}`:** Prevents native `<button>` triggers inside a `<form>` from accidentally submitting the form, while avoiding injecting an invalid `type="button"` attribute when `asChild` renders an `<a>` or `<div>`.
- **Internal Scroll Layout:** The dialog uses `flex flex-col max-h-[90dvh]`, `Header`/`Footer` use `shrink-0`, and `Body` uses `flex-1 overflow-y-auto`. This guarantees the modal never overflows the viewport and only the body scrolls.
- **Scroll Lock Restoration:** Saves `previousOverflow` before setting `"hidden"` instead of resetting to `""`, so it doesn't clobber existing page/layout overflow styles.
- **Automatic ARIA Wiring:** `useId()` in `ModalRoot` guarantees unique IDs even if multiple modals exist on the page, linking `Modal.Title` and `Modal.Description` to `role="dialog"` automatically.
- **SSR Guard:** Checking `typeof document === "undefined"` before `createPortal(..., document.body)` prevents crashes in server-rendered environments.
