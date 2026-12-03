# Modal

Accessible dialog built with the **Compound Component** pattern, **Context**, **`createPortal`**, **CVA**, and Radix **Slot** (`asChild`). Supports both controlled and uncontrolled open state.

## Sub-Components & Props

### `Modal` (Root)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `open` | `boolean` | `undefined` | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Initial open state for uncontrolled usage. |
| `onOpenChange` | `(nextOpen: boolean) => void` | `undefined` | Fires whenever the modal opens or closes. |

### `Modal.Content`
Extends `ComponentProps<"div">`.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `"dim" \| "blur"` | `"dim"` | Backdrop overlay style. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"` | Dialog max-width (`full` uses `90dvh` × `95vw`). |

### Other Sub-Components
* **`Modal.Trigger` / `Modal.Close`:** Extend `ComponentProps<"button">` + `asChild?: boolean`.
* **`Modal.Header` / `Modal.Body` / `Modal.Footer`:** Layout containers (`ComponentProps<"div">`); `Body` scrolls internally (`overflow-y-auto`).
* **`Modal.Title` / `Modal.Description`:** Auto-wired to `aria-labelledby` and `aria-describedby` via `useId()`.
* **`Modal.Consumer`:** Render-prop helper `children: ({ isOpen, close }) => ReactNode` for closing an uncontrolled modal programmatically.

## Usage Examples

### Basic (Uncontrolled + `asChild`)

```tsx
<Modal>
  <Modal.Trigger asChild>
    <Button>Add new cabin</Button>
  </Modal.Trigger>

  <Modal.Content size="lg" variant="blur">
    <Modal.Header>
      <Modal.Title>Create Cabin</Modal.Title>
      <Modal.Close asChild>
        <Button variant="ghost" size="icon-sm">✕</Button>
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

### Closing After Form Submit (`Modal.Consumer`)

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

### Controlled Mode

```tsx
const [open, setOpen] = useState(false);

<Modal open={open} onOpenChange={setOpen}>
  <Modal.Content>...</Modal.Content>
</Modal>
```

## Architecture Pseudocode

```text
ModalRoot({ open, defaultOpen = false, onOpenChange, children }):
  state: ownOpen = useState(defaultOpen)
  ids: titleId = useId(), descriptionId = useId()
  isControlled = open !== undefined
  isOpen = isControlled ? open : ownOpen

  setIsOpen(next):
    if (!isControlled) setOwnOpen(next)
    onOpenChange?.(next)

  provide Context { isOpen, setIsOpen, titleId, descriptionId }

ModalTrigger / ModalClose({ asChild, onClick, ...props }):
  Comp = asChild ? Slot : "button"
  onClick -> run user onClick, then setIsOpen(true / false)

ModalContent({ variant, size, children }):
  effect 1 (when isOpen): listen window "keydown" -> Escape calls setIsOpen(false)
  effect 2 (when isOpen): save body.style.overflow, set "hidden", restore on cleanup
  if (!isOpen || typeof document === "undefined") return null

  return createPortal(
    <Backdrop onMouseDown={e => e.target === e.currentTarget && setIsOpen(false)}>
      <Dialog role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}>
        {children}
      </Dialog>
    </Backdrop>,
    document.body
  )
```

## Key Decisions & Gotchas

* **`onMouseDown` instead of `onClick` on Backdrop:** Checking `e.target === e.currentTarget` on `mousedown` prevents accidentally closing the modal when a user highlights text inside an input and releases the mouse outside the dialog.
* **SSR safety guard:** `typeof document === "undefined"` prevents `createPortal(..., document.body)` from crashing during server-side rendering.
* **Scroll lock cleanup:** Saves and restores `previousOverflow` rather than hardcoding `""`, avoiding conflicts if another overlay or layout already set `overflow`.
* **Automatic ARIA wiring:** `titleId` and `descriptionId` are generated once in `ModalRoot` via `useId()` so `Modal.Title` and `Modal.Description` link to `role="dialog"` with zero manual `id` props.