# cassini-UI

Every component in cassini-ui sits on top of the exact same five-layer foundation:

> Design Tokens `(@theme)` → Variant Engine (`cva`) → Class Merger (`cn`) → TypeScript Contract (`ComponentProps`) → `Vite` Library Build

## 1. `cn()` — `clsx` AND `tailwind-merge`

```ts
// src/utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Stage A: What clsx Does (Conditional Joining)

Without `clsx`, building dynamic class strings with template literals gets messy fast (leaving stray `"undefined"` or `"false"` text in the HTML class attribute).
**`clsx` accepts strings, arrays, objects, booleans, null, and undefined, discards anything falsy, and joins the rest into one clean string**

```js
clsx("px-4 py-2", isDisabled && "opacity-50", undefined, {
  "border-cassini-danger": hasError,
});
// If isDisabled = false, hasError = true:
// → "px-4 py-2 border-cassini-danger"
```

In CSS, the order of classes inside `class="..."` does NOT decide which class wins. The winner is whichever class appears later inside Tailwind's compiled CSS stylesheet.
If `.px-4` happens to be generated below `.px-8` in the CSS file, `px-4` silently beats `px-8` and the developer's override does nothing.

## Stage B: What tailwind-merge (twMerge) Does (Conflict Resolution)

`twMerge` knows Tailwind's utility groups (`px-*` belongs to horizontal padding, `bg-*` to background color, `text-xs/text-sm` to font size, while `text-red-500` belongs to text color). When it reads the string from clsx left-to-right, any later utility in the same group deletes the earlier one.

```ts
twMerge("px-4 py-2 bg-cassini-primary px-8 bg-red-600");
// → "py-2 px-8 bg-red-600"
// Notice: px-4 and bg-cassini-primary are removed; unrelated py-2 stays intact.
```

> Golden rule: Always put the consumer's className prop last inside `cn(buttonVariants({ variant, size }), className)`. Putting it first makes your library defaults delete the user's overrides.

<br>

## 2. `cva` (class-variance-authority) — The Variant Engine

Without **CVA**, styling a component with 4 variants and 3 sizes means writing nested ternaries or maintaining manual lookup objects plus manually writing matching TypeScript union types (`variant?: "primary" | "danger" | ...`). Every time you add a variant, you have to update two separate places.

`cva` takes two arguments — a base class string and a config object—and returns a reusable function

<br>
## 3. TypeScript Component Formula (`ComponentProps` + `Omit` + React 19 `ref`)
