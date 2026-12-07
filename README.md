# Cassini UI (`@cassini-ui/react`)

[![Storybook](https://img.shields.io/badge/Storybook-Live%20Docs-FF4785?logo=storybook&logoColor=white)](https://cassini-ui.vercel.app)

An accessible, composable **React 19 + Tailwind CSS v4** component library built with TypeScript, Class Variance Authority (CVA), and Radix UI `Slot`.

**[Explore the interactive Storybook →](https://cassini-ui.vercel.app)**

## Component Index (13)

|  #  | Component                     | Category      | Highlights                                                                |
| :-: | :---------------------------- | :------------ | :------------------------------------------------------------------------ |
|  1  | [Badge](#badge)               | Data Display  | Status & category pills with 5 variants and 2 sizes                       |
|  2  | [Button](#button)             | Actions       | 6 variants, text & icon sizes, polymorphic `asChild`                      |
|  3  | [Checkbox](#checkbox)         | Form Controls | Styled native checkbox with animated SVG checkmark                        |
|  4  | [DropdownMenu](#dropdownmenu) | Overlays      | Viewport-aware menu, `menu`/`menuitem` ARIA roles, `asChild`              |
|  5  | [FileInput](#fileinput)       | Form Controls | Styled native file upload input (`primary` & `outline`)                   |
|  6  | [Input](#input)               | Form Controls | Single-line text input with sizes and `aria-invalid` styling              |
|  7  | [Label](#label)               | Form Controls | Accessible form label with disabled-peer styling                          |
|  8  | [Modal](#modal)               | Overlays      | Portaled `dialog`, dim/blur backdrop, scroll lock, render-prop `Consumer` |
|  9  | [Pagination](#pagination)     | Navigation    | Controlled/uncontrolled state, boundary clamping, `asChild` links         |
| 10  | [Select](#select)             | Form Controls | Portaled `listbox`, groups, labels, separators, checkmarks, focus restore |
| 11  | [Spinner](#spinner)           | Feedback      | Lightweight CSS ring loader with `role="status"` and 4 sizes              |
| 12  | [Table](#table)               | Data Display  | Scrollable wrapper, variants, sticky header, row selection, alignment     |
| 13  | [Textarea](#textarea)         | Form Controls | Resizable multi-line text input with size variants                        |

## Contents

- [Features](#features)
- [Installation](#installation)
- [Setup](#setup)
- [Theming & Dark Mode](#theming--dark-mode)
- [Components & API Reference](#components--api-reference)
- [Utilities](#utilities)
- [Development & Testing](#development--testing)
- [License](#license)

## Features

- **React 19 Ready** — Native `ref`-as-prop support and strict TypeScript prop types exported for every component and sub-component.
- **Accessible by Default** — Semantic ARIA roles (`dialog`, `menu`, `menuitem`, `listbox`, `option`, `status`), keyboard dismissal (`Escape`), focus restoration, and `aria-invalid` error styling.
- **Composable Compound APIs** — Dot-notation compound components (`Table`, `Modal`, `DropdownMenu`, `Select`, `Pagination`) supporting both controlled and uncontrolled state.
- **Polymorphic `asChild` Support** — Merge styles and behavior onto custom elements or router links via `@radix-ui/react-slot`.
- **Pre-compiled CSS & CSS Variables** — Zero Tailwind configuration required in consuming apps; theme the entire palette using `--cassini-*` custom properties.

## Installation

```bash
npm install @cassini-ui/react
```

> **Peer Dependencies:** Requires `react` `^19.0.0` and `react-dom` `^19.0.0`.

## Setup

Import the library stylesheet once at the root of your application (e.g., `src/main.tsx` or `src/App.tsx`):

```tsx
import "@cassini-ui/react/style.css";
```

## Theming & Dark Mode

Cassini UI exposes CSS custom properties prefixed with `--cassini-*`. Toggle dark mode by adding the `.dark` class to a parent element (such as `<html>` or `<body>`), or override any token in your own stylesheet:

```css
:root {
  --cassini-primary: #18181b;
  --cassini-primary-fg: #fafafa;
  --cassini-success: #16a34a;
  --cassini-warning: #d97706;
  --cassini-danger: #dc2626;
  --cassini-danger-fg: #ffffff;
  --cassini-danger-text: #dc2626;
  --cassini-bg: #ffffff;
  --cassini-fg: #09090b;
  --cassini-surface: #ffffff;
  --cassini-border: #e4e4e7;
  --cassini-ring: #18181b;
  --cassini-radius: 0.375rem;
}
```

---

## Components & API Reference

> **Note:** Every component and DOM-rendering sub-component forwards all standard attributes of its underlying HTML element (including `className`, `id`, `style`, `aria-*`, `data-*`, and event handlers), merging custom classes via `cn()`.

---

### Badge

Compact pill indicator for statuses, counts, or categories. Renders a `<span>`.

```tsx
import { Badge } from "@cassini-ui/react";

export function StatusBadges() {
  return (
    <div className="flex gap-2">
      <Badge variant="neutral">Draft</Badge>
      <Badge variant="primary">New</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger" size="sm">
        Failed
      </Badge>
    </div>
  );
}
```

| Prop      | Type                                                           | Default     | Description                                            |
| :-------- | :------------------------------------------------------------- | :---------- | :----------------------------------------------------- |
| `variant` | `"neutral" \| "primary" \| "success" \| "warning" \| "danger"` | `"neutral"` | Visual color and border treatment.                     |
| `size`    | `"sm" \| "md"`                                                 | `"md"`      | Controls padding, font size, and nested SVG icon size. |

---

### Button

Interactive action trigger with text/icon sizing and polymorphic `asChild` support. Renders a `<button>` (or child element when `asChild` is `true`).

```tsx
import { Button } from "@cassini-ui/react";

export function ActionButtons() {
  return (
    <div className="flex gap-2">
      <Button variant="primary" onClick={() => console.log("Saved")}>
        Save changes
      </Button>
      <Button variant="outline" size="sm">
        Cancel
      </Button>
      <Button variant="danger">Delete</Button>
      <Button variant="link" asChild>
        <a href="/docs">Read docs</a>
      </Button>
    </div>
  );
}
```

| Prop      | Type                                                                     | Default     | Description                                                                                  |
| :-------- | :----------------------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------------------- |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "danger" \| "link"` | `"primary"` | Visual style variant.                                                                        |
| `size`    | `"sm" \| "md" \| "lg" \| "icon-sm" \| "icon" \| "icon-lg"`               | `"md"`      | Dimensions, padding, font size, and default SVG icon size (`icon-*` renders square buttons). |
| `asChild` | `boolean`                                                                | `false`     | Merges button styles and props onto the immediate child element via Radix `Slot`.            |

---

### Checkbox

Accessible native checkbox (`<input type="checkbox">`) paired with a custom animated SVG checkmark.

```tsx
import { Checkbox, Label } from "@cassini-ui/react";

export function TermsCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" variant="default" size="md" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  );
}
```

| Prop      | Type                   | Default     | Description                                                                          |
| :-------- | :--------------------- | :---------- | :----------------------------------------------------------------------------------- |
| `variant` | `"default" \| "soft"`  | `"default"` | Solid primary fill (`"default"`) or tinted translucent fill (`"soft"`) when checked. |
| `size`    | `"sm" \| "md" \| "lg"` | `"md"`      | Controls checkbox dimensions, border radius, and checkmark scale.                    |

_(Forwards all standard `<input>` checkbox props such as `checked`, `defaultChecked`, `onChange`, `disabled`, and `aria-invalid`.)_

---

### DropdownMenu

Viewport-aware contextual menu with `menu`/`menuitem` ARIA roles, automatic top/bottom flipping, outside-click dismissal, and `Escape` key closing.

```tsx
import { Button, DropdownMenu } from "@cassini-ui/react";

export function ActionsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end" size="md">
        <DropdownMenu.Label>Account</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.Item onClick={() => console.log("Edit")}>
          Edit profile
        </DropdownMenu.Item>
        <DropdownMenu.Item variant="warning">Archive</DropdownMenu.Item>
        <DropdownMenu.Item variant="danger" disabled>
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
```

#### `DropdownMenu` (Root)

| Prop           | Type                      | Default | Description                                       |
| :------------- | :------------------------ | :------ | :------------------------------------------------ |
| `open`         | `boolean`                 | —       | Controlled open state.                            |
| `defaultOpen`  | `boolean`                 | `false` | Initial open state when uncontrolled.             |
| `onOpenChange` | `(open: boolean) => void` | —       | Callback fired whenever the menu opens or closes. |

#### `DropdownMenu.Trigger`

| Prop      | Type      | Default | Description                                                                                |
| :-------- | :-------- | :------ | :----------------------------------------------------------------------------------------- |
| `asChild` | `boolean` | `false` | Merges trigger props (`aria-haspopup`, `aria-expanded`, `onClick`) onto its child element. |

#### `DropdownMenu.Content`

| Prop         | Type                           | Default   | Description                                                                  |
| :----------- | :----------------------------- | :-------- | :--------------------------------------------------------------------------- |
| `size`       | `"sm" \| "md" \| "lg"`         | `"md"`    | Controls minimum width (`min-w-36` / `min-w-48` / `min-w-60`) and font size. |
| `align`      | `"start" \| "center" \| "end"` | `"start"` | Horizontal alignment relative to the trigger (clamped inside the viewport).  |
| `sideOffset` | `number`                       | `4`       | Distance in pixels between the trigger and menu panel.                       |

#### `DropdownMenu.Item`

| Prop      | Type                                 | Default     | Description                                                                                                |
| :-------- | :----------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------------- |
| `variant` | `"default" \| "warning" \| "danger"` | `"default"` | Text and hover highlight tone.                                                                             |
| `inset`   | `boolean`                            | `false`     | Adds left padding (`pl-8`) to align text with items containing leading icons.                              |
| `asChild` | `boolean`                            | `false`     | Renders the child element via Radix `Slot` while preserving `role="menuitem"` and close-on-click behavior. |

#### Layout Sub-components

- **`DropdownMenu.Label`** — Renders a non-interactive section heading (`<div>`).
- **`DropdownMenu.Separator`** — Renders a horizontal divider (`role="separator"`).

---

### FileInput

Styled native file upload control (`<input type="file">`).

```tsx
import { FileInput, Label } from "@cassini-ui/react";

export function AvatarUpload() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="avatar">Profile picture</Label>
      <FileInput id="avatar" variant="outline" size="md" accept="image/*" />
    </div>
  );
}
```

| Prop      | Type                     | Default     | Description                                                                  |
| :-------- | :----------------------- | :---------- | :--------------------------------------------------------------------------- |
| `variant` | `"primary" \| "outline"` | `"primary"` | Styles the embedded file-picker button as solid primary or bordered outline. |
| `size`    | `"sm" \| "md" \| "lg"`   | `"md"`      | Controls text size and file button height/padding.                           |

_(Forwards standard file `<input>` attributes such as `accept`, `multiple`, `onChange`, `disabled`, and `aria-invalid`.)_

---

### Input

Single-line text input (`<input>`) with focus ring and `aria-invalid` error state styling.

```tsx
import { Input, Label } from "@cassini-ui/react";

export function EmailField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" size="md" placeholder="you@example.com" />
    </div>
  );
}
```

| Prop      | Type                   | Default     | Description                                                                   |
| :-------- | :--------------------- | :---------- | :---------------------------------------------------------------------------- |
| `type`    | `string`               | `"text"`    | Native HTML input type (`"text"`, `"email"`, `"password"`, `"number"`, etc.). |
| `variant` | `"default"`            | `"default"` | Visual border and surface style.                                              |
| `size`    | `"sm" \| "md" \| "lg"` | `"md"`      | Controls input height, horizontal padding, and font size.                     |

---

### Label

Accessible form field label (`<label>`) with automatic disabled cursor/opacity styling for peer or nested disabled controls.

```tsx
import { Label } from "@cassini-ui/react";

export function FieldLabel() {
  return (
    <Label htmlFor="username" size="md">
      Username
    </Label>
  );
}
```

| Prop   | Type                   | Default | Description                                                     |
| :----- | :--------------------- | :------ | :-------------------------------------------------------------- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"`  | Controls label font size (`text-xs` / `text-sm` / `text-base`). |

---

### Modal

Portaled accessible dialog (`role="dialog"`, `aria-modal="true"`) with automatic `aria-labelledby`/`aria-describedby` linking, body scroll locking, backdrop click dismissal, and `Escape` key closing.

```tsx
import { Button, Modal } from "@cassini-ui/react";

export function DeleteAccountModal() {
  return (
    <Modal>
      <Modal.Trigger asChild>
        <Button variant="danger">Delete account</Button>
      </Modal.Trigger>
      <Modal.Content variant="blur" size="md">
        <Modal.Header>
          <Modal.Title>Delete account</Modal.Title>
          <Modal.Close asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Close">
              ✕
            </Button>
          </Modal.Close>
        </Modal.Header>
        <Modal.Body>
          <Modal.Description>
            This action permanently removes your account and cannot be undone.
          </Modal.Description>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close asChild>
            <Button variant="outline">Cancel</Button>
          </Modal.Close>
          <Modal.Consumer>
            {({ close }) => (
              <Button
                variant="danger"
                onClick={() => {
                  // perform delete...
                  close();
                }}
              >
                Confirm delete
              </Button>
            )}
          </Modal.Consumer>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
```

#### `Modal` (Root)

| Prop           | Type                          | Default | Description                                    |
| :------------- | :---------------------------- | :------ | :--------------------------------------------- |
| `open`         | `boolean`                     | —       | Controlled open state.                         |
| `defaultOpen`  | `boolean`                     | `false` | Initial open state when uncontrolled.          |
| `onOpenChange` | `(nextOpen: boolean) => void` | —       | Callback fired when the modal opens or closes. |

#### `Modal.Trigger` & `Modal.Close`

| Prop      | Type      | Default | Description                                                                  |
| :-------- | :-------- | :------ | :--------------------------------------------------------------------------- |
| `asChild` | `boolean` | `false` | Merges open/close click handlers and ARIA attributes onto the child element. |

#### `Modal.Content`

| Prop      | Type                                     | Default | Description                                                                          |
| :-------- | :--------------------------------------- | :------ | :----------------------------------------------------------------------------------- |
| `variant` | `"dim" \| "blur"`                        | `"dim"` | Backdrop overlay treatment (`bg-black/60` vs blurred overlay).                       |
| `size`    | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"`  | Dialog panel width (`max-w-sm` through `max-w-4xl`, or `90dvh × 95vw` for `"full"`). |

#### `Modal.Consumer`

| Prop       | Type                                                              | Default | Description                                                                                                                              |
| :--------- | :---------------------------------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------- |
| `children` | `(controls: { isOpen: boolean; close: () => void }) => ReactNode` | —       | Render prop providing access to modal state and a programmatic `close()` helper (useful inside uncontrolled modals after async actions). |

#### Layout Sub-components

- **`Modal.Header`** — Top bar container (`<div>`) with bottom border.
- **`Modal.Title`** — Dialog heading (`<h2>`) automatically wired to `aria-labelledby`.
- **`Modal.Description`** — Muted description text (`<p>`) automatically wired to `aria-describedby`.
- **`Modal.Body`** — Vertically scrollable main content region (`<div>`).
- **`Modal.Footer`** — Right-aligned action bar (`<div>`) with top border.

---

### Pagination

Composable pagination controls (`<nav aria-label="Pagination">`) with automatic page clamping, boundary disabling, shared root `size`/`variant`/`disabled` context, and `asChild` support for router links.

```tsx
import { Pagination } from "@cassini-ui/react";

export function TablePagination() {
  return (
    <Pagination
      totalItems={42}
      pageSize={10}
      variant="outline"
      size="sm"
      onPageChange={(page) => console.log("Page:", page)}
    >
      <Pagination.Content justify="between">
        <Pagination.Info />
        <Pagination.Controls>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Current padded />
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  );
}
```

#### `Pagination` (Root)

| Prop               | Type                     | Default   | Description                                                                           |
| :----------------- | :----------------------- | :-------- | :------------------------------------------------------------------------------------ |
| `page`             | `number`                 | —         | Controlled active page (1-indexed, automatically clamped to `[1, totalPages]`).       |
| `defaultPage`      | `number`                 | `1`       | Initial page when uncontrolled.                                                       |
| `onPageChange`     | `(page: number) => void` | —         | Callback fired when the active page changes.                                          |
| `totalItems`       | `number`                 | —         | Total number of items (used to compute `totalPages` and the `Pagination.Info` range). |
| `pageSize`         | `number`                 | `10`      | Number of items per page (minimum `1`).                                               |
| `totalPages`       | `number`                 | —         | Explicit total page count override when an API doesn't return `totalItems`.           |
| `variant`          | `"ghost" \| "outline"`   | `"ghost"` | Default button variant inherited by `Previous` and `Next`.                            |
| `size`             | `"sm" \| "md" \| "lg"`   | `"md"`    | Default size inherited by buttons and text sub-components.                            |
| `disabled`         | `boolean`                | `false`   | Disables all navigation controls (e.g., while data is fetching).                      |
| `hideOnSinglePage` | `boolean`                | `false`   | Returns `null` when `totalPages <= 1`.                                                |

#### `Pagination.Content`

| Prop      | Type                                        | Default    | Description                                     |
| :-------- | :------------------------------------------ | :--------- | :---------------------------------------------- |
| `justify` | `"start" \| "center" \| "end" \| "between"` | `"center"` | Flex horizontal distribution of child sections. |
| `gap`     | `"sm" \| "md" \| "lg"`                      | `"md"`     | Spacing between top-level sections.             |

#### `Pagination.Controls`

| Prop  | Type                   | Default | Description                                           |
| :---- | :--------------------- | :------ | :---------------------------------------------------- |
| `gap` | `"xs" \| "sm" \| "md"` | `"xs"`  | Spacing between previous, current, and next elements. |

#### `Pagination.Previous` & `Pagination.Next`

| Prop       | Type                   | Default                   | Description                                                                                             |
| :--------- | :--------------------- | :------------------------ | :------------------------------------------------------------------------------------------------------ |
| `variant`  | `"ghost" \| "outline"` | Inherits root (`"ghost"`) | Overrides the root button variant.                                                                      |
| `size`     | `"sm" \| "md" \| "lg"` | Inherits root (`"md"`)    | Overrides the root button size.                                                                         |
| `asChild`  | `boolean`              | `false`                   | Renders the child element (such as a router `<Link>` or `<a>`), guarding disabled clicks automatically. |
| `disabled` | `boolean`              | Auto                      | Disabled automatically on the first/last page or when root `disabled` is `true`.                        |

_(Omit `children` for compact icon-only chevron buttons with built-in `aria-label`s, or pass text for labeled buttons.)_

#### `Pagination.Info` & `Pagination.Current`

| Prop       | Type                   | Default                | Description                                                                                    |
| :--------- | :--------------------- | :--------------------- | :--------------------------------------------------------------------------------------------- |
| `size`     | `"sm" \| "md" \| "lg"` | Inherits root (`"md"`) | Controls text size.                                                                            |
| `padded`   | `boolean`              | `false`                | Adds horizontal padding (`px-2`).                                                              |
| `children` | `ReactNode`            | Auto                   | Optional custom text; defaults to `Showing X to Y of Z` (`Info`) and `Page X / Y` (`Current`). |

---

### Select

Custom accessible dropdown select with a portaled `role="listbox"`, automatic trigger-width matching, viewport collision flipping, item groups, labels, separators, checkmarks, and `Escape` focus restoration.

```tsx
import { Select } from "@cassini-ui/react";

export function PlanSelect() {
  return (
    <Select defaultValue="pro" onValueChange={(val) => console.log(val)}>
      <Select.Trigger size="md">
        <Select.Value placeholder="Choose a plan" />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>Plans</Select.Label>
          <Select.Item value="free">Free</Select.Item>
          <Select.Item value="pro">Pro</Select.Item>
          <Select.Separator />
          <Select.Item value="enterprise" disabled>
            Enterprise
          </Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
}
```

#### `Select` (Root)

| Prop            | Type                      | Default | Description                                                   |
| :-------------- | :------------------------ | :------ | :------------------------------------------------------------ |
| `value`         | `string`                  | —       | Controlled selected value.                                    |
| `defaultValue`  | `string`                  | `""`    | Initial selected value in uncontrolled mode.                  |
| `onValueChange` | `(value: string) => void` | —       | Callback fired when an option is selected.                    |
| `disabled`      | `boolean`                 | `false` | Disables the select trigger and prevents opening the listbox. |

#### `Select.Trigger`

| Prop      | Type                              | Default     | Description                                                          |
| :-------- | :-------------------------------- | :---------- | :------------------------------------------------------------------- |
| `variant` | `"default" \| "error" \| "ghost"` | `"default"` | Trigger border and background appearance.                            |
| `size`    | `"sm" \| "md" \| "lg"`            | `"md"`      | Controls trigger height, padding, font size, and chevron size.       |
| `asChild` | `boolean`                         | `false`     | Merges trigger props and click behavior onto a custom child element. |

#### `Select.Value`

| Prop          | Type     | Default                 | Description                                         |
| :------------ | :------- | :---------------------- | :-------------------------------------------------- |
| `placeholder` | `string` | `"Select an option..."` | Fallback text displayed when no option is selected. |

#### `Select.Content`

| Prop         | Type     | Default | Description                                                 |
| :----------- | :------- | :------ | :---------------------------------------------------------- |
| `sideOffset` | `number` | `4`     | Distance in pixels between the trigger and listbox popover. |

#### `Select.Item`

| Prop        | Type                             | Default      | Description                                                                          |
| :---------- | :------------------------------- | :----------- | :----------------------------------------------------------------------------------- |
| `value`     | `string`                         | _(required)_ | Unique string value associated with the option.                                      |
| `size`      | `"sm" \| "md" \| "lg"`           | `"md"`       | Controls option height, padding, and text/icon size.                                 |
| `inset`     | `boolean`                        | `false`      | Adds size-aware left padding to align text with options containing leading icons.    |
| `align`     | `"left" \| "right" \| "between"` | `"left"`     | Horizontal alignment of inner option content.                                        |
| `gap`       | `"sm" \| "md" \| "lg"`           | `"md"`       | Spacing between inner content children (e.g., icon and label).                       |
| `showCheck` | `boolean`                        | `true`       | Displays the trailing checkmark indicator when the option is selected.               |
| `asChild`   | `boolean`                        | `false`      | Renders the child element via Radix `Slot` with `role="option"` and `aria-selected`. |

#### `Select.Label`

| Prop    | Type      | Default | Description                                             |
| :------ | :-------- | :------ | :------------------------------------------------------ |
| `inset` | `boolean` | `false` | Adds left padding (`pl-9`) to align with inset options. |

#### Layout Sub-components

- **`Select.Group`** — Semantic option group wrapper (`role="group"`).
- **`Select.Separator`** — Horizontal divider (`role="separator"`) between option groups.

---

### Spinner

Lightweight CSS ring loader (`role="status"`) with reduced-motion support.

```tsx
import { Spinner } from "@cassini-ui/react";

export function LoadingState() {
  return <Spinner variant="primary" size="md" aria-label="Loading data" />;
}
```

| Prop         | Type                                | Default     | Description                                                                |
| :----------- | :---------------------------------- | :---------- | :------------------------------------------------------------------------- |
| `variant`    | `"primary" \| "current" \| "muted"` | `"primary"` | Ring color (`"current"` inherits parent text color, ideal inside buttons). |
| `size`       | `"sm" \| "md" \| "lg" \| "xl"`      | `"md"`      | Spinner diameter and stroke thickness (`16px` / `24px` / `40px` / `64px`). |
| `aria-label` | `string`                            | `"Loading"` | Accessible status label announced to screen readers.                       |

---

### Table

Responsive, keyboard-scrollable data table wrapped in a focusable container (`tabIndex={0}`) with row hover states, sticky headers, selection highlighting, and cell alignment.

```tsx
import { Table } from "@cassini-ui/react";

export function UsersTable() {
  return (
    <Table variant="default" size="md" hoverable stickyHeader>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
          <Table.Head align="right">Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row selected>
          <Table.Cell>Rishabh Joshi</Table.Cell>
          <Table.Cell>Maintainer</Table.Cell>
          <Table.Cell align="right">Active</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={3}>1 total user</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  );
}
```

#### `Table` (Root)

| Prop               | Type                                              | Default     | Description                                                                                                 |
| :----------------- | :------------------------------------------------ | :---------- | :---------------------------------------------------------------------------------------------------------- |
| `variant`          | `"default" \| "striped" \| "bordered" \| "ghost"` | `"default"` | Table divider and row-banding style.                                                                        |
| `size`             | `"sm" \| "md" \| "lg"`                            | `"md"`      | Controls cell padding and typography scale.                                                                 |
| `hoverable`        | `boolean`                                         | `false`     | Highlights `<tbody>` rows on pointer hover.                                                                 |
| `stickyHeader`     | `boolean`                                         | `false`     | Pins `<thead>` to the top of the scroll container.                                                          |
| `wrapperClassName` | `string`                                          | —           | Classes applied to the outer scrollable `<div>` wrapper (useful for setting `max-h-*` with `stickyHeader`). |

#### `Table.Row`

| Prop       | Type      | Default | Description                                               |
| :--------- | :-------- | :------ | :-------------------------------------------------------- |
| `selected` | `boolean` | `false` | Applies a tinted primary background highlight to the row. |

#### `Table.Head` & `Table.Cell`

| Prop    | Type                            | Default  | Description                                                 |
| :------ | :------------------------------ | :------- | :---------------------------------------------------------- |
| `align` | `"left" \| "center" \| "right"` | `"left"` | Horizontal text alignment inside the `<th>` or `<td>` cell. |

#### Layout Sub-components

- **`Table.Header`** — Styled `<thead>` with uppercase muted column headers.
- **`Table.Body`** — Styled `<tbody>` container for data rows.
- **`Table.Footer`** — Styled `<tfoot>` container for summary rows.

---

### Textarea

Vertically resizable multi-line text input (`<textarea>`) with focus ring and `aria-invalid` styling.

```tsx
import { Label, Textarea } from "@cassini-ui/react";

export function BioField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="bio">Bio</Label>
      <Textarea
        id="bio"
        size="md"
        rows={4}
        placeholder="Tell us about yourself..."
      />
    </div>
  );
}
```

| Prop      | Type                   | Default     | Description                                                                             |
| :-------- | :--------------------- | :---------- | :-------------------------------------------------------------------------------------- |
| `variant` | `"default"`            | `"default"` | Visual border and surface style.                                                        |
| `size`    | `"sm" \| "md" \| "lg"` | `"md"`      | Controls minimum height (`min-h-16` / `min-h-20` / `min-h-24`), padding, and font size. |

---

## Utilities

### `cn(...inputs)`

Combines `clsx` and `tailwind-merge` to conditionally compose and deduplicate Tailwind classes:

```tsx
import { cn } from "@cassini-ui/react";

const classes = cn("px-4 py-2", isActive && "bg-cassini-primary", customClass);
```

---

## Development & Testing

```bash
# Run unit tests (Vitest + React Testing Library)
npm run test:run

# Run Storybook browser & accessibility tests (Playwright + axe-core)
npm run test:storybook

# Run all test suites
npm run test:all

# Launch Storybook locally
npm run storybook

# Build library bundle and TypeScript declarations
npm run build
```

## License

MIT © [Rishabh Joshi](https://github.com/joshir16) — [GitHub Repository](https://github.com/joshir16/cassini-ui)
