import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from "./Modal";
import { Button } from "../button/Button";
import { Input } from "../input/Input";
import { Label } from "../label/Label";

const meta = {
  title: "Overlays/Modal",
  component: Modal,
  parameters: {
    docs: {
      description: {
        component:
          "Accessible compound dialog rendered via React Portal with body scroll locking, Escape and backdrop dismissal, and `Modal.Consumer` for imperative closing.",
      },
    },
  },
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description: "Initial open state in uncontrolled mode.",
      table: { defaultValue: { summary: "false" } },
    },
    open: {
      control: false,
      description: "Controlled open state.",
    },
    onOpenChange: {
      action: "openChanged",
      description: "Callback fired when the modal opens or closes.",
    },
  },
  args: {
    defaultOpen: false,
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: null,
    defaultOpen: false,
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger asChild>
        <Button>Open modal</Button>
      </Modal.Trigger>
      <Modal.Content variant="blur" size="md">
        <Modal.Header>
          <div>
            <Modal.Title>Edit profile</Modal.Title>
            <Modal.Description>
              Update your public display name and email address.
            </Modal.Description>
          </div>
          <Modal.Close asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Close modal">
              ✕
            </Button>
          </Modal.Close>
        </Modal.Header>
        <Modal.Body className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="modal-name">Name</Label>
            <Input id="modal-name" defaultValue="Rishabh Joshi" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="modal-email">Email</Label>
            <Input
              id="modal-email"
              type="email"
              defaultValue="rishabh@example.com"
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close asChild>
            <Button variant="outline">Cancel</Button>
          </Modal.Close>
          <Modal.Consumer>
            {({ close }) => <Button onClick={close}>Save changes</Button>}
          </Modal.Consumer>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
};

export const SizesAndBackdrops: Story = {
  args: {
    children: null,
    defaultOpen: false,
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
        <Modal key={size}>
          <Modal.Trigger asChild>
            <Button variant="outline">Size: {size}</Button>
          </Modal.Trigger>
          <Modal.Content size={size} variant={size === "sm" ? "dim" : "blur"}>
            <Modal.Header>
              <Modal.Title>Modal ({size})</Modal.Title>
              <Modal.Close asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Close">
                  ✕
                </Button>
              </Modal.Close>
            </Modal.Header>
            <Modal.Body>
              <Modal.Description>
                Press Escape or click the backdrop to dismiss this dialog.
              </Modal.Description>
            </Modal.Body>
            <Modal.Footer>
              <Modal.Close asChild>
                <Button>Done</Button>
              </Modal.Close>
            </Modal.Footer>
          </Modal.Content>
        </Modal>
      ))}
    </div>
  ),
};
