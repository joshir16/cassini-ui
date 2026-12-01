# `grid-ui` TypeScript Cheat Sheet

> **Golden Rule:** TypeScript is just **sticky notes on boxes**. Every single TypeScript line gets deleted before your code runs in the browser. It cannot change how React works—it only warns you when you put the wrong shape into the wrong box.

---

## The 2-Pass Workflow (Stop Your Brain From Freezing)

Never fight React logic and TypeScript errors at the same time. Split every component into two passes:

1. **Pass 1 — Build in JS Brain:** Write your state, Context, Portal, and Tailwind first. If TypeScript throws a red squiggle while you are thinking, slap `: any` on it and keep moving.
2. **Pass 2 — Snap on the Types (2 mins):** Once the component works in Storybook, delete `: any` and copy the matching LEGO block from this sheet.

---

## 1. The 7-Symbol Decoder Ring

95% of React TypeScript is just these 7 symbols combined in different ways:

| Symbol       | Plain English                    | `grid-ui` Example          | What It Means                                               |
| :----------- | :------------------------------- | :------------------------- | :---------------------------------------------------------- |
| `:`          | **"is of type"**                 | `isOpen: boolean`          | `isOpen` can only be `true` or `false`.                     |
| `?`          | **"optional"**                   | `disabled?: boolean`       | Caller can pass it or leave it out (`undefined`).           |
| `\|`         | **"OR"**                         | `"sm" \| "md" \| "lg"`     | Must be one of these exact choices.                         |
| `&`          | **"AND (glue together)"**        | `TypeA & TypeB`            | Has all properties of `TypeA` **plus** `TypeB`.             |
| `< >`        | **"fill in the blank"**          | `ComponentProps<"button">` | A template waiting for a specific type inside.              |
| `() => void` | **"function returning nothing"** | `onClose: () => void`      | A callback that runs an action (like `setIsOpen(false)`).   |
| `?.`         | **"call only if it exists"**     | `onClick?.(e)`             | Runs `onClick(e)` if provided; skips safely if `undefined`. |

---

## 2. The 10 LEGO Blocks for `grid-ui`

Copy and adapt these exact shapes whenever you build a new component.

### Block 1: Always Use `type` (Skip `interface`)

Use `type` for everything in `grid-ui` so you only ever remember one syntax (`type Name = ...`).

```ts
// Object shape
type ModalRootProps = {
  children: ReactNode; // required
  open?: boolean; // optional
  onOpenChange?: (open: boolean) => void; // optional callback taking a boolean
};

// Fixed list of allowed strings (Literal Union)
type ModalSize = "sm" | "md" | "lg" | "full";
```

---

### Block 2: Typing `children`

Any component that wraps JSX between opening and closing tags uses `ReactNode`.

```tsx
import { type ReactNode } from "react";

type WrapperProps = {
  children: ReactNode; // accepts JSX, strings, numbers, null, fragments
};
```

---

### Block 3: Wrapping a Native HTML Element (`ComponentProps`)

Gives your component every native HTML attribute (`className`, `id`, `disabled`, `aria-*`, `onClick`, and React 19 `ref`) in one line.

```tsx
import { type ComponentProps } from "react";

// Swap "button" for "div", "input", "label", "table", "tr", "td", etc.
export type ModalCloseProps = ComponentProps<"button">;

function ModalClose({ className, onClick, ...props }: ModalCloseProps) {
  return (
    <button
      type="button"
      className={cn("cursor-pointer", className)}
      onClick={(e) => {
        onClick?.(e); // run caller's click handler if they passed one
        // ...your logic here
      }}
      {...props}
    />
  );
}
```

> **Why destructure `onClick` and `className` first?** Because `{...props}` at the end overwrites anything written before it. Pulling them out lets you merge `className` with `cn()` and run both `onClick` handlers safely.

---

### Block 4: Gluing Native HTML Props + CVA Variants (`& VariantProps`)

Use `&` to combine native HTML props with the variants you defined in `cva`.

```tsx
import { type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

const modalVariants = cva("base-classes", {
  variants: {
    size: {
      sm: "max-w-sm",
      md: "max-w-lg",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

// Glue: native <div> props  +  CVA variants  +  your custom props (optional)
export type ModalContentProps = ComponentProps<"div"> &
  VariantProps<typeof modalVariants> & {
    // add extra custom props here if needed
  };
```

> **Trap to avoid:** Never leave an empty variant object like `size: {}` or `variant: {}` inside `cva`. TypeScript turns empty objects into type `never`, which breaks your props. Only write keys that have actual options.

---

### Block 5: Fixing Native Prop Collisions (`Omit`)

Native `<input>` already has a built-in HTML `size` attribute (a `number`). If your CVA also has `size: "sm" | "md" | "lg"`, TypeScript refuses to combine `number` and `string`.

**Fix:** Erase the HTML version first with `Omit<OriginalType, "propToRemove">`.

```tsx
export type InputProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>;
```

Read it in English: _"Give me all `<input>` props **except** HTML's `size`, then glue on my CVA variants."_

---

### Block 6: Typing Events (JSX vs. `window`)

Events come from two different places. Mixing them up causes red squiggles:

- **Inside JSX (`onClick`, `onMouseDown`, `onChange`):** Import the type from `"react"`.
- **Inside `useEffect` (`window.addEventListener`):** Do **NOT** import from `"react"`—use the built-in browser event automatically.

```tsx
import { type MouseEvent, type ChangeEvent } from "react";

// 1. JSX mouse event -> specify WHICH HTML tag it lives on inside < >
function handleBackdropMouseDown(e: MouseEvent<HTMLDivElement>) {
  if (e.target === e.currentTarget) {
    setIsOpen(false);
  }
}

// 2. JSX input change event
function handleChange(e: ChangeEvent<HTMLInputElement>) {
  console.log(e.target.value);
}

// 3. window.addEventListener inside useEffect -> NO React import!
useEffect(() => {
  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") setIsOpen(false);
  }
  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);
```

> **Zero-memorization trick:** Write an inline function `onClick={(e) => ...}` in VS Code and **hover your mouse over `e`**. VS Code prints the exact type for you—copy and paste it.

---

### Block 7: Compound Component Context + Guard Hook

Use this exact 15-line skeleton for `Modal`, `Table`, `DropdownMenu`, `Tabs`, etc.

```tsx
import { createContext, useContext } from "react";

// 1. Describe what lives inside the shared Context box
type ModalContextValue = {
  isOpen: boolean;
  setIsOpen: (next: boolean) => void;
};

// 2. Box starts empty (null) until <Modal> wraps the tree
const ModalContext = createContext<ModalContextValue | null>(null);

// 3. Guard hook guarantees context is NEVER null after this check
function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal sub-components must be rendered inside <Modal>.");
  }
  return context; // TypeScript now knows this is strictly ModalContextValue
}
```

> **Why `| null`?** Before `<Modal>` renders, no provider exists yet, so the default value has to be `null`. The `if (!context) throw` line proves to TypeScript that `null` is impossible afterward, so you never have to write `context?.isOpen`.

---

### Block 8: `useState` and `useRef`

- **Simple values:** TypeScript guesses automatically—**do not type them**.

```ts
const [isOpen, setIsOpen] = useState(false); // TS already knows: boolean
const [query, setQuery] = useState(""); // TS already knows: string
```

- **Empty starting values (`null`) or unions:** Tell TS what will go in there later using `< >`.

```ts
const [selectedId, setSelectedId] = useState<string | null>(null);
const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

// DOM refs always start at null -> tell TS which HTML element it points to
const triggerRef = useRef<HTMLButtonElement>(null);
```

---

### Block 9: `asChild` (Composing With `<Button>`)

```tsx
import { Slot } from "@radix-ui/react-slot";

export type ModalTriggerProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function ModalTrigger({ asChild = false, ...props }: ModalTriggerProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp {...props} />;
}
```

---

### Block 10: Storybook File Template (`*.stories.tsx`)

Never rewrite this from memory—copy this block and swap the component name:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from "./Modal";

const meta = {
  title: "Components/Modal",
  component: Modal.Content,
  tags: ["autodocs"],
  args: {
    variant: "dim",
    size: "md",
  },
} satisfies Meta<typeof Modal.Content>;

export default meta;
type Story = StoryObj<typeof meta>;
```

---

## 3. The `import type` Rule (`verbatimModuleSyntax`)

Your `grid-ui` Vite setup enforces `verbatimModuleSyntax`. Follow this simple test on every import:

- **Does it stay in the browser at runtime?** (Components, hooks, `cva`, `cn`, `createPortal`) → **Normal import**
- **Does it vanish when compiled?** (`ComponentProps`, `ReactNode`, `VariantProps`, `MouseEvent`, `Meta`, `StoryObj`) → **Add `type`**

```tsx
// Good
import { useState, type ComponentProps, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

// Error under verbatimModuleSyntax
import { useState, ComponentProps } from "react";
```

---

## 4. Emergency Error Decoder

> **Read TypeScript errors from the BOTTOM UP.** Skip the first 10 lines of component-chain noise and read only the **last 2 lines**—that is where the real bug lives.

| Error You See                                                                                       | What Happened                                                                                            | 1-Line Fix                                                                                            |
| :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| `... is a type and must be imported using a type-only import`                                       | Forgot `type` in an import.                                                                              | Change `{ MouseEvent }` to `{ type MouseEvent }`.                                                     |
| `Type 'undefined' is not assignable to type '...'`                                                  | Using an optional prop or `null` value without checking it first.                                        | Add a guard (`if (!value) return`), optional chaining (`fn?.()`), or fallback (`value ?? "default"`). |
| `Type '"md"' is not assignable to type 'never'`                                                     | Left an empty `{}` in CVA variants, or collided with an HTML prop like `<input size>`.                   | Delete empty `size: {}` in CVA, or wrap HTML props with `Omit<ComponentProps<"input">, "size">`.      |
| `Property 'type' does not exist on type 'HTMLAttributes<HTMLDivElement>'`                           | Put a button/input attribute on the wrong tag (like `type="button"` on a `<div>`).                       | Remove the attribute or fix the tag inside `ComponentProps<"tag">`.                                   |
| `Argument of type 'MouseEvent' is not assignable to parameter of type 'MouseEvent<HTMLDivElement>'` | Imported React's `MouseEvent` for a `window` listener, or forgot to import React's `MouseEvent` for JSX. | JSX handler → import `type MouseEvent` from `"react"`. `window` listener → remove the React import.   |
| `Fast refresh only works when a file only exports components`                                       | Exported a hook or Context alongside a component in a `.tsx` file.                                       | Remove `export` from `ModalContext` / `useModalContext`, or move them to a separate `.ts` file.       |

---

## 5. Three VS Code Shortcuts That Replace Memorizing

1. **Hover over anything:** Shows the exact inferred type (works on `e`, props, hooks, and CVA functions).
2. **`Ctrl + Space` inside JSX props or quotes:** Shows every valid prop or variant option (e.g., `size="|<Ctrl+Space>"` lists `"sm"`, `"md"`, `"lg"`, `"full"`).
3. **Click a red squiggle + `Ctrl + .` (Quick Fix):** Automatically adds missing `type` keywords to imports or generates missing fields.
