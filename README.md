# Cassini UI (`@cassini-ui/react`)

An accessible, composable **React 19 + Tailwind CSS v4** component library built with TypeScript, Class Variance Authority (CVA), and Radix UI `Slot`.

## Contents

- [Features](#features)
- [Installation](#installation)
- [Setup](#setup)
- [Theming & Dark Mode](#theming--dark-mode)
- [Components & API Reference](#components--api-reference)
- [Development & Testing](#development--testing)
- [License](#license)

## Component Index (13)

|  #  | Component                     | Category      | Highlights                                                       |
| :-: | :---------------------------- | :------------ | :--------------------------------------------------------------- |
|  1  | [Badge](#badge)               | Data Display  | Status & category pills with variants and sizes                  |
|  2  | [Button](#button)             | Actions       | Variants, sizes, polymorphic `asChild` support                   |
|  3  | [Checkbox](#checkbox)         | Form Controls | Styled native checkbox with custom SVG checkmark                 |
|  4  | [DropdownMenu](#dropdownmenu) | Overlays      | Viewport-aware menu, `menu`/`menuitem` ARIA roles                |
|  5  | [FileInput](#fileinput)       | Form Controls | Styled native file upload input                                  |
|  6  | [Input](#input)               | Form Controls | Variants, sizes, native input forwarding                         |
|  7  | [Label](#label)               | Form Controls | Accessible form field label with size variants                   |
|  8  | [Modal](#modal)               | Overlays      | Portaled `dialog`, scroll lock, Escape/backdrop close            |
|  9  | [Pagination](#pagination)     | Navigation    | Controlled/uncontrolled state, boundary clamping, `asChild`      |
| 10  | [Select](#select)             | Form Controls | Portaled `listbox`, groups, labels, separators, focus restore    |
| 11  | [Spinner](#spinner)           | Feedback      | Lightweight CSS ring loader with `role="status"`                 |
| 12  | [Table](#table)               | Data Display  | Scrollable wrapper, sticky header, row selection, cell alignment |
| 13  | [Textarea](#textarea)         | Form Controls | Multi-line text input with variants and sizes                    |

## Features

- **React 19 Ready** — Built with native `ref`-as-prop support and strict TypeScript types.
- **Accessible by Default** — Semantic ARIA roles (`dialog`, `menu`, `menuitem`, `listbox`, `option`, `status`), keyboard dismissal (`Escape`), focus restoration, and verified WCAG AA compliance.
- **Composable Compound APIs** — Flexible sub-components (`Table`, `Modal`, `DropdownMenu`, `Select`, `Pagination`) supporting controlled and uncontrolled state.
- **Polymorphic `asChild` Support** — Merge props and behavior onto custom elements or router links via `@radix-ui/react-slot`.
- **Pre-compiled CSS & CSS Variables** — Zero Tailwind configuration required in consuming apps; customize the entire palette via `--cassini-*` tokens.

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

Cassini UI uses CSS custom properties prefixed with `--cassini-*`. Toggle dark mode by adding the `.dark` class to a parent element (such as `<html>` or `<body>`), or override any token in your own stylesheet:

```css
:root {
  --cassini-primary: #18181b;
  --cassini-primary-fg: #fafafa;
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

### Badge

Compact indicator for statuses, counts, or categories.

```tsx
import { Badge } from "@cassini-ui/react";

export function StatusBadges() {
  return (
    <div className="flex gap-2">
      <Badge variant="default">New</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Failed</Badge>
      <Badge variant="outline">v1.0.0</Badge>
    </div>
  );
}
```

| Prop        | Type                     | Default     | Description                                                                                   |
| :---------- | :----------------------- | :---------- | :-------------------------------------------------------------------------------------------- |
| `variant`   | `BadgeProps["variant"]`  | `"default"` | Visual style (`"default"`, `"secondary"`, `"outline"`, `"danger"`, `"success"`, `"warning"`). |
| `size`      | `BadgeProps["size"]`     | `"md"`      | Controls padding and font size.                                                               |
| `className` | `string`                 | —           | Additional Tailwind or custom classes merged via `cn()`.                                      |
| `...props`  | `ComponentProps<"span">` | —           | All standard HTML `<span>` attributes.                                                        |

---

### Button

Interactive action trigger with polymorphic `asChild` support.

```tsx
import { Button } from "@cassini-ui/react";

export function ActionButtons() {
  return (
    <div className="flex gap-2">
      <Button onClick={() => console.log("Saved")}>Save changes</Button>
      <Button variant="outline" size="sm">
        Cancel
      </Button>
      <Button asChild>
        <a href="/docs">Read docs</a>
      </Button>
    </div>
  );
}
```

| Prop        | Type                       | Default     | Description                                                                               |
| :---------- | :------------------------- | :---------- | :---------------------------------------------------------------------------------------- |
| `variant`   | `ButtonProps["variant"]`   | `"default"` | Visual style variant from `buttonVariants`.                                               |
| `size`      | `ButtonProps["size"]`      | `"md"`      | Button dimensions and padding.                                                            |
| `asChild`   | `boolean`                  | `false`     | Renders the child element via Radix `Slot`, merging button classes and props onto it.     |
| `className` | `string`                   | —           | Additional classes merged via `cn()`.                                                     |
| `...props`  | `ComponentProps<"button">` | —           | All standard HTML `<button>` attributes (including `ref`, `disabled`, `type`, `onClick`). |

---

### Checkbox

Accessible native checkbox wrapped with a custom animated SVG checkmark.

```tsx
import { Checkbox, Label } from "@cassini-ui/react";

export function TermsCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  );
}
```

| Prop        | Type                                              | Default     | Description                                                                                                        |
| :---------- | :------------------------------------------------ | :---------- | :----------------------------------------------------------------------------------------------------------------- |
| `variant`   | `CheckboxProps["variant"]`                        | `"default"` | Visual style variant for the checkbox and checkmark.                                                               |
| `size`      | `CheckboxProps["size"]`                           | `"md"`      | Controls box and checkmark dimensions.                                                                             |
| `className` | `string`                                          | —           | Additional classes applied to the `<input>` element.                                                               |
| `...props`  | `Omit<ComponentProps<"input">, "size" \| "type">` | —           | All standard HTML checkbox `<input>` attributes (`checked`, `defaultChecked`, `onChange`, `disabled`, `id`, etc.). |

---

### DropdownMenu

Viewport-aware contextual menu with semantic `menu` and `menuitem` ARIA roles.

```tsx
import { DropdownMenu } from "@cassini-ui/react";

export function ActionsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Account</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.Item onClick={() => console.log("Edit")}>
          Edit
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
```

| Sub-component            | Key Props                                     | Description                                                                       |
| :----------------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------- |
| `DropdownMenu`           | `open`, `defaultOpen`, `onOpenChange`         | Root provider managing controlled or uncontrolled open state.                     |
| `DropdownMenu.Trigger`   | `asChild`, `...buttonProps`                   | Toggles the menu open/closed and manages `aria-expanded` / `aria-haspopup`.       |
| `DropdownMenu.Content`   | `align`, `sideOffset`, `className`            | Portaled menu container with viewport collision awareness and `Escape` dismissal. |
| `DropdownMenu.Item`      | `disabled`, `onClick`, `asChild`, `className` | Interactive `menuitem` that closes the menu on selection.                         |
| `DropdownMenu.Label`     | `className`, `children`                       | Non-interactive section heading inside the menu.                                  |
| `DropdownMenu.Separator` | `className`                                   | Visual divider between menu item groups.                                          |

---

### FileInput

Styled native file upload control.

```tsx
import { FileInput, Label } from "@cassini-ui/react";

export function AvatarUpload() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="avatar">Profile picture</Label>
      <FileInput id="avatar" accept="image/*" />
    </div>
  );
}
```

| Prop        | Type                                              | Default     | Description                                                                                       |
| :---------- | :------------------------------------------------ | :---------- | :------------------------------------------------------------------------------------------------ |
| `variant`   | `FileInputProps["variant"]`                       | `"default"` | Visual style variant from `fileInputVariants`.                                                    |
| `size`      | `FileInputProps["size"]`                          | `"md"`      | Controls height, padding, and text size.                                                          |
| `className` | `string`                                          | —           | Additional classes merged via `cn()`.                                                             |
| `...props`  | `Omit<ComponentProps<"input">, "size" \| "type">` | —           | All standard HTML file `<input>` attributes (`accept`, `multiple`, `onChange`, `disabled`, etc.). |

---

### Input

Single-line text input with consistent focus ring and sizing.

```tsx
import { Input, Label } from "@cassini-ui/react";

export function EmailField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}
```

| Prop        | Type                                    | Default     | Description                                                                                    |
| :---------- | :-------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------- |
| `type`      | `string`                                | `"text"`    | Native HTML input type (`"text"`, `"email"`, `"password"`, `"number"`, etc.).                  |
| `variant`   | `InputProps["variant"]`                 | `"default"` | Visual style variant from `inputVariants`.                                                     |
| `size`      | `InputProps["size"]`                    | `"md"`      | Controls input height, padding, and font size.                                                 |
| `className` | `string`                                | —           | Additional classes merged via `cn()`.                                                          |
| `...props`  | `Omit<ComponentProps<"input">, "size">` | —           | All standard HTML `<input>` attributes (`value`, `onChange`, `placeholder`, `disabled`, etc.). |

---

### Label

Accessible form field label paired with inputs via `htmlFor`.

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

| Prop        | Type                      | Default | Description                                                           |
| :---------- | :------------------------ | :------ | :-------------------------------------------------------------------- |
| `size`      | `LabelProps["size"]`      | `"md"`  | Controls label font size and weight.                                  |
| `className` | `string`                  | —       | Additional classes merged via `cn()`.                                 |
| `...props`  | `ComponentProps<"label">` | —       | All standard HTML `<label>` attributes (`htmlFor`, `children`, etc.). |

---

### Modal

Portaled accessible dialog with body scroll lock, backdrop dismissal, `Escape` key handling, and focus restoration.

```tsx
import { Modal } from "@cassini-ui/react";

export function DeleteAccountModal() {
  return (
    <Modal>
      <Modal.Trigger>Delete account</Modal.Trigger>
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>Delete account</Modal.Title>
          <Modal.Close>Close</Modal.Close>
        </Modal.Header>
        <Modal.Body>
          <Modal.Description>This action cannot be undone.</Modal.Description>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>Cancel</Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
```

| Sub-component       | Key Props                             | Description                                                                    |
| :------------------ | :------------------------------------ | :----------------------------------------------------------------------------- |
| `Modal`             | `open`, `defaultOpen`, `onOpenChange` | Root provider managing controlled or uncontrolled dialog visibility.           |
| `Modal.Trigger`     | `asChild`, `...buttonProps`           | Opens the modal when activated.                                                |
| `Modal.Content`     | `className`, `children`               | Portaled backdrop + `role="dialog"` panel with scroll lock and `Escape` close. |
| `Modal.Header`      | `className`, `children`               | Top layout region for title and close controls.                                |
| `Modal.Title`       | `className`, `children`               | Accessible heading linked via `aria-labelledby`.                               |
| `Modal.Description` | `className`, `children`               | Accessible summary linked via `aria-describedby`.                              |
| `Modal.Body`        | `className`, `children`               | Main scrollable content area of the dialog.                                    |
| `Modal.Footer`      | `className`, `children`               | Bottom action bar for confirmation/cancel buttons.                             |
| `Modal.Close`       | `asChild`, `...buttonProps`           | Closes the modal when clicked.                                                 |
| `Modal.Consumer`    | `children: (ctx) => ReactNode`        | Render-prop consumer exposing modal state and `close`/`open` helpers.          |

---

### Pagination

Composable pagination controls with automatic boundary clamping and optional `asChild` link rendering.

```tsx
import { Pagination } from "@cassini-ui/react";

export function TablePagination() {
  return (
    <Pagination
      totalItems={42}
      pageSize={10}
      onPageChange={(page) => console.log(page)}
    >
      <Pagination.Content>
        <Pagination.Info />
        <Pagination.Controls>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Current />
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  );
}
```

| Sub-component         | Key Props                                                       | Description                                                         |
| :-------------------- | :-------------------------------------------------------------- | :------------------------------------------------------------------ |
| `Pagination`          | `totalItems`, `pageSize`, `page`, `defaultPage`, `onPageChange` | Root provider calculating total pages and clamping page boundaries. |
| `Pagination.Content`  | `className`, `children`                                         | Flex container for info text and navigation controls.               |
| `Pagination.Info`     | `className`, `children`                                         | Displays the current item range (e.g., `Showing 1–10 of 42`).       |
| `Pagination.Controls` | `className`, `children`                                         | Groups the previous, current, and next controls.                    |
| `Pagination.Previous` | `asChild`, `disabled`, `className`                              | Navigates to the previous page; auto-disables on page 1.            |
| `Pagination.Current`  | `className`                                                     | Displays the current page indicator.                                |
| `Pagination.Next`     | `asChild`, `disabled`, `className`                              | Navigates to the next page; auto-disables on the last page.         |

---

### Select

Custom accessible dropdown select with portaled `listbox`, item groups, disabled options, and focus restoration.

```tsx
import { Select } from "@cassini-ui/react";

export function PlanSelect() {
  return (
    <Select defaultValue="pro" onValueChange={(val) => console.log(val)}>
      <Select.Trigger>
        <Select.Value placeholder="Choose a plan" />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>Plans</Select.Label>
          <Select.Item value="free">Free</Select.Item>
          <Select.Item value="pro">Pro</Select.Item>
          <Select.Item value="enterprise" disabled>
            Enterprise
          </Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
}
```

| Sub-component      | Key Props                                                                    | Description                                                    |
| :----------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------- |
| `Select`           | `value`, `defaultValue`, `onValueChange`, `open`, `onOpenChange`, `disabled` | Root provider managing selected value and open state.          |
| `Select.Trigger`   | `className`, `disabled`, `children`                                          | Button that opens the listbox and displays the selected value. |
| `Select.Value`     | `placeholder`, `className`                                                   | Renders the active item's label or the fallback `placeholder`. |
| `Select.Content`   | `className`, `children`                                                      | Portaled `role="listbox"` container.                           |
| `Select.Group`     | `className`, `children`                                                      | Semantically groups related options.                           |
| `Select.Label`     | `className`, `children`                                                      | Heading label for a `Select.Group`.                            |
| `Select.Item`      | `value` (required), `disabled`, `className`, `children`                      | Selectable `role="option"` item.                               |
| `Select.Separator` | `className`                                                                  | Visual divider between option groups.                          |

---

### Spinner

Lightweight CSS ring spinner with built-in screen-reader status semantics.

```tsx
import { Spinner } from "@cassini-ui/react";

export function LoadingState() {
  return <Spinner size="md" aria-label="Loading data" />;
}
```

| Prop         | Type                      | Default     | Description                                                                                    |
| :----------- | :------------------------ | :---------- | :--------------------------------------------------------------------------------------------- |
| `variant`    | `SpinnerProps["variant"]` | `"default"` | Color variant from `spinnerVariants`.                                                          |
| `size`       | `SpinnerProps["size"]`    | `"md"`      | Controls spinner diameter and ring thickness.                                                  |
| `aria-label` | `string`                  | `"Loading"` | Accessible label announced to assistive technology (`role="status"` is applied automatically). |
| `className`  | `string`                  | —           | Additional classes merged via `cn()`.                                                          |
| `...props`   | `ComponentProps<"span">`  | —           | All standard HTML `<span>` attributes.                                                         |

---

### Table

Responsive, keyboard-scrollable data table with sticky header support, row selection, and cell alignment.

```tsx
import { Table } from "@cassini-ui/react";

export function UsersTable() {
  return (
    <Table hoverable stickyHeader>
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

| Sub-component  | Key Props                                                                                        | Description                                                                             |
| :------------- | :----------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| `Table`        | `variant`, `size`, `hoverable`, `stickyHeader`, `wrapperClassName`, `className`, `...tableProps` | Renders a focusable, horizontally scrollable wrapper (`tabIndex={0}`) around `<table>`. |
| `Table.Header` | `className`, `...theadProps`                                                                     | Styled `<thead>` with uppercase muted header typography.                                |
| `Table.Body`   | `className`, `...tbodyProps`                                                                     | Styled `<tbody>` container for data rows.                                               |
| `Table.Row`    | `selected`, `className`, `...trProps`                                                            | Table row (`<tr>`) with optional `selected` highlight state.                            |
| `Table.Head`   | `align`, `className`, `...thProps`                                                               | Header cell (`<th>`) supporting horizontal alignment (`align`).                         |
| `Table.Cell`   | `align`, `className`, `...tdProps`                                                               | Data cell (`<td>`) supporting horizontal alignment (`align`).                           |
| `Table.Footer` | `className`, `...tfootProps`                                                                     | Styled `<tfoot>` summary row container.                                                 |

---

### Textarea

Multi-line text input with consistent Cassini UI styling.

```tsx
import { Label, Textarea } from "@cassini-ui/react";

export function BioField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="bio">Bio</Label>
      <Textarea id="bio" rows={4} placeholder="Tell us about yourself..." />
    </div>
  );
}
```

| Prop        | Type                         | Default     | Description                                                                                               |
| :---------- | :--------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------- |
| `variant`   | `TextareaProps["variant"]`   | `"default"` | Visual style variant from `textareaVariants`.                                                             |
| `size`      | `TextareaProps["size"]`      | `"md"`      | Controls padding and font size.                                                                           |
| `className` | `string`                     | —           | Additional classes merged via `cn()`.                                                                     |
| `...props`  | `ComponentProps<"textarea">` | —           | All standard HTML `<textarea>` attributes (`rows`, `placeholder`, `value`, `onChange`, `disabled`, etc.). |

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
