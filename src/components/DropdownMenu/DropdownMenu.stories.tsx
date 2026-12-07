import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropdownMenu } from "./DropdownMenu";
import { Button } from "../button/Button";

const meta = {
  title: "Overlays/DropdownMenu",
  component: DropdownMenu,
  parameters: {
    docs: {
      description: {
        component:
          "Portal-rendered contextual menu with automatic viewport collision flipping, outside-click dismissal, and Escape key handling.",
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
      description: "Callback fired when open state changes.",
    },
  },
  args: {
    defaultOpen: false,
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: null,
    defaultOpen: false,
  },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        <DropdownMenu.Label>Account</DropdownMenu.Label>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
        <DropdownMenu.Item>Settings</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="warning">Archive</DropdownMenu.Item>
        <DropdownMenu.Item variant="danger">Delete account</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const AlignmentsAndSizes: Story = {
  args: {
    children: null,
    defaultOpen: false,
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <Button variant="outline" size="sm">
            Small / Start
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content size="sm" align="start">
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
          <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <Button variant="outline" size="sm">
            Medium / Center
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content size="md" align="center">
          <DropdownMenu.Item>View details</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Export (disabled)</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <Button variant="outline" size="sm">
            Large / End
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content size="lg" align="end">
          <DropdownMenu.Label>Workspace Actions</DropdownMenu.Label>
          <DropdownMenu.Item>Transfer ownership</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="danger">
            Leave workspace
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  ),
};
