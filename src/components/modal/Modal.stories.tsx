import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from "./Modal";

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
      description: "Backdrop overlay style",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full"],
      description: "Dialog panel width",
    },
  },
  args: {
    variant: "dim",
    size: "md",
  },
} satisfies Meta<typeof Modal.Content>;

export default meta;
type Story = StoryObj<typeof meta>;

const triggerClass =
  "rounded-md bg-grid-primary px-4 py-2 text-sm font-medium text-grid-primary-fg hover:bg-grid-primary-hover";

const secondaryBtnClass =
  "rounded-md border border-grid-border px-3 py-1.5 text-sm font-medium text-grid-fg hover:bg-grid-border/20";

export const Default: Story = {
  render: ({ variant, size }) => (
    <Modal>
      <Modal.Trigger className={triggerClass}>Open Modal</Modal.Trigger>

      <Modal.Content variant={variant} size={size}>
        <Modal.Header>
          <h2 className="text-lg font-semibold">Edit Profile</h2>
          <Modal.Close
            aria-label="Close modal"
            className="rounded p-1 text-grid-muted-fg hover:text-grid-fg"
          >
            ✕
          </Modal.Close>
        </Modal.Header>

        <Modal.Body>
          <p className="text-sm text-grid-muted-fg">
            Update your account details below. Click outside the dialog or press
            Cancel to close.
          </p>
        </Modal.Body>

        <Modal.Footer>
          <Modal.Close className={secondaryBtnClass}>Cancel</Modal.Close>
          <Modal.Close className={triggerClass}>Save Changes</Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
};

export const ConfirmationDialog: Story = {
  args: {
    variant: "dim",
    size: "sm",
  },
  render: ({ variant, size }) => (
    <Modal>
      <Modal.Trigger className="rounded-md bg-grid-danger px-4 py-2 text-sm font-medium text-white">
        Delete Cabin
      </Modal.Trigger>

      <Modal.Content variant={variant} size={size}>
        <Modal.Header>
          <h2 className="text-lg font-semibold">Delete Cabin #004?</h2>
          <Modal.Close
            aria-label="Close modal"
            className="rounded p-1 text-grid-muted-fg hover:text-grid-fg"
          >
            ✕
          </Modal.Close>
        </Modal.Header>

        <Modal.Body>
          <p className="text-sm text-grid-muted-fg">
            This will permanently remove the cabin and all associated booking
            records. This action cannot be undone.
          </p>
        </Modal.Body>

        <Modal.Footer>
          <Modal.Close className={secondaryBtnClass}>Cancel</Modal.Close>
          <Modal.Close className="rounded-md bg-grid-danger px-3 py-1.5 text-sm font-medium text-white">
            Delete
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
};
