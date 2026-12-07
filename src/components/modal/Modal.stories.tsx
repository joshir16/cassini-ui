import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
// Adjust path/variant names (e.g., "destructive" vs "danger") to match your Button export
import { Button, type ButtonProps } from "../button/Button";
import { Modal, type ModalContentProps } from "./Modal";

type DemoModalProps = Pick<ModalContentProps, "variant" | "size"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  triggerLabel?: string;
  triggerVariant?: ButtonProps["variant"];
  title?: string;
  description?: string;
  confirmLabel?: string;
  confirmVariant?: ButtonProps["variant"];
  children?: ReactNode;
};

function DemoModal({
  variant,
  size,
  open,
  defaultOpen,
  onOpenChange,
  triggerLabel = "Open Modal",
  triggerVariant = "primary",
  title = "Edit Profile",
  description = "Click the backdrop, press Escape, or click Cancel to close. Use the Controls panel to switch backdrop and size.",
  confirmLabel = "Save Changes",
  confirmVariant = "primary",
  children,
}: DemoModalProps) {
  return (
    <Modal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Modal.Trigger asChild>
        <Button variant={triggerVariant}>{triggerLabel}</Button>
      </Modal.Trigger>

      <Modal.Content variant={variant} size={size}>
        <Modal.Header>
          <Modal.Title>{title}</Modal.Title>
          <Modal.Close
            aria-label="Close modal"
            className="rounded p-1 text-cassini-muted-fg hover:text-cassini-fg"
          >
            ✕
          </Modal.Close>
        </Modal.Header>

        <Modal.Body className="space-y-3">
          {description && <Modal.Description>{description}</Modal.Description>}
          {children}
        </Modal.Body>

        <Modal.Footer>
          <Modal.Close asChild>
            <Button variant="secondary">Cancel</Button>
          </Modal.Close>
          <Modal.Close asChild>
            <Button variant={confirmVariant}>{confirmLabel}</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}

const meta = {
  title: "Components/Modal",
  component: Modal.Content,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["dim", "blur"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full"],
    },
  },
  args: {
    variant: "dim",
    size: "md",
  },
  render: (args) => <DemoModal {...args} />,
} satisfies Meta<typeof Modal.Content>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ----------------------------- UNCONTROLLED ----------------------------- */

export const Default: Story = {};

export const ConfirmationDialog: Story = {
  args: { size: "sm" },
  render: (args) => (
    <DemoModal
      {...args}
      triggerLabel="Delete Cabin"
      triggerVariant="danger"
      title="Delete Cabin #004?"
      description="This permanently removes the cabin and all associated bookings. This action cannot be undone."
      confirmLabel="Delete"
      confirmVariant="danger"
    />
  ),
};

/* ------------------------------ CONTROLLED ------------------------------ */

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [open, setOpen] = useState(false);
    const [blockClose, setBlockClose] = useState(false);

    function handleOpenChange(nextOpen: boolean) {
      if (!nextOpen && blockClose) return;
      setOpen(nextOpen);
    }

    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            Open From Outside
          </Button>

          <DemoModal
            {...args}
            open={open}
            onOpenChange={handleOpenChange}
            triggerLabel="Open Via Trigger"
            title="Controlled Modal"
            description="Parent owns the state. Toggle the guard below to block Escape, backdrop, and close button clicks."
          >
            <label className="flex items-center gap-2 text-sm text-cassini-fg">
              <input
                type="checkbox"
                checked={blockClose}
                onChange={(e) => setBlockClose(e.target.checked)}
              />
              Simulate unsaved changes (block close)
            </label>
          </DemoModal>
        </div>

        <p className="text-xs text-cassini-muted-fg">
          Parent state: <strong>{open ? "open" : "closed"}</strong>
        </p>
      </div>
    );
  },
};

/* ------------------------- SCROLL LOCK & OVERFLOW ----------------------- */

export const ScrollableBody: Story = {
  args: { variant: "blur" },
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => (
    <div className="flex min-h-[150vh] flex-col items-center pt-20">
      <p className="mb-4 text-xs text-cassini-muted-fg">
        Scroll this page before and after opening to verify body scroll lock.
      </p>

      <DemoModal
        {...args}
        triggerLabel="Open Long Content"
        title="Terms of Service"
        description="Header and footer stay pinned while only Modal.Body scrolls."
      >
        <div className="space-y-4 text-sm text-cassini-muted-fg">
          {Array.from({ length: 12 }, (_, i) => (
            <p key={i}>
              Section {i + 1}: Scrolling inside this panel should not scroll the
              background page behind the backdrop.
            </p>
          ))}
        </div>
      </DemoModal>
    </div>
  ),
};
