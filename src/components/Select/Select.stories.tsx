import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, type SelectTriggerProps } from "./Select";

const meta = {
  title: "Components/Select",
  component: Select.Trigger,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "error"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    variant: "default",
    size: "md",
    disabled: false,
  },
} satisfies Meta<typeof Select.Trigger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-40">
      <Select>
        <Select.Trigger {...args}>
          <Select.Value placeholder="Sort cabins by..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Label>Sort by</Select.Label>
          <Select.Item value="name-asc">Name (A-Z)</Select.Item>
          <Select.Item value="name-desc">Name (Z-A)</Select.Item>

          <Select.Separator />

          <Select.Item value="regularPrice-asc">Price (low first)</Select.Item>
          <Select.Item value="regularPrice-desc">
            Price (high first)
          </Select.Item>
          <Select.Item value="maxCapacity-desc" disabled>
            Capacity (high first)
          </Select.Item>
        </Select.Content>
      </Select>
    </div>
  ),
};

export const WithDefaultValue: Story = {
  render: (args) => (
    <div className="w-40">
      <Select defaultValue="regularPrice-asc">
        <Select.Trigger {...args}>
          <Select.Value placeholder="Sort cabins by..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Item value="name-asc">Name (A-Z)</Select.Item>
          <Select.Item value="regularPrice-asc">Price (low first)</Select.Item>
          <Select.Item value="regularPrice-desc">
            Price (high first)
          </Select.Item>
        </Select.Content>
      </Select>
    </div>
  ),
};

function ControlledSelectDemo(args: SelectTriggerProps) {
  const [sortBy, setSortBy] = useState("name-asc");

  return (
    <div className="flex w-40 flex-col gap-3">
      <Select value={sortBy} onValueChange={setSortBy}>
        <Select.Trigger {...args}>
          <Select.Value placeholder="Sort cabins by..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Item value="name-asc">Name (A-Z)</Select.Item>
          <Select.Item value="regularPrice-asc">Price (low first)</Select.Item>
          <Select.Item value="regularPrice-desc">
            Price (high first)
          </Select.Item>
        </Select.Content>
      </Select>

      <div className="flex items-center justify-between text-xs text-grid-muted-fg">
        <span>Value: {sortBy || "none"}</span>
        <button
          type="button"
          onClick={() => setSortBy("")}
          className="cursor-pointer underline hover:text-grid-fg"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export const Controlled: Story = {
  render: (args) => <ControlledSelectDemo {...args} />,
};
