import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropdownMenu } from "./DropdownMenu";
import { Button } from "../button/Button";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu.Content,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    align: {
      control: "select",
      options: ["start", "center", "end"],
    },
    sideOffset: {
      control: { type: "number", min: 0, max: 24, step: 2 },
    },
  },
  args: {
    size: "md",
    align: "start",
    sideOffset: 4,
  },
} satisfies Meta<typeof DropdownMenu.Content>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant={"outline"} size={"sm"}>
          Open Menu
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content {...args}>
        <DropdownMenu.Label className="px-2.5 py-1.5 text-xs font-semibold text-grid-muted-fg">
          Actions
        </DropdownMenu.Label>

        <DropdownMenu.Item inset>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item inset>Edit</DropdownMenu.Item>
        <DropdownMenu.Item inset>Inset Item</DropdownMenu.Item>

        <DropdownMenu.Item disabled>Disabled Item</DropdownMenu.Item>

        <DropdownMenu.Separator className="-mx-1 my-1 h-px bg-grid-border" />

        <DropdownMenu.Item variant="warning">Archive</DropdownMenu.Item>
        <DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};
