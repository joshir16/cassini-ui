import { useState, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, type SelectTriggerProps } from "./Select";

function SvgIcon({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  sort: (
    <SvgIcon
      d="m3 16 4 4 4-4M7 20V4m14 4-4-4-4 4m4-4v16"
      className="text-cassini-muted-fg"
    />
  ),
  arrowUp: (
    <SvgIcon d="m5 12 7-7 7 7M12 19V5" className="text-cassini-muted-fg" />
  ),
  arrowDown: (
    <SvgIcon d="M12 5v14m7-7-7 7-7-7" className="text-cassini-muted-fg" />
  ),
  tag: (
    <SvgIcon
      d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"
      className="text-emerald-500"
    />
  ),
  ban: (
    <SvgIcon
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM4.9 4.9l14.2 14.2"
      className="text-cassini-muted-fg"
    />
  ),
};

const meta = {
  title: "Components/Select",
  component: Select.Trigger,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "error", "ghost"],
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
    <div className="w-56">
      <Select>
        <Select.Trigger {...args}>
          <Select.Value placeholder="Choose a cabin..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Item size={args.size} value="001">
            Cabin 001
          </Select.Item>
          <Select.Item size={args.size} value="002">
            Cabin 002
          </Select.Item>
          <Select.Item size={args.size} value="003" disabled>
            Cabin 003 (Maintenance)
          </Select.Item>
        </Select.Content>
      </Select>
    </div>
  ),
};

const filterOptions: { value: string; label: string; icon?: ReactNode }[] = [
  { value: "all", label: "All cabins" },
  { value: "with-discount", label: "With discount", icon: ICONS.tag },
  { value: "no-discount", label: "No discount", icon: ICONS.ban },
];

export const IconsAndInset: Story = {
  render: (args) => (
    <div className="w-56">
      <Select defaultValue="with-discount">
        <Select.Trigger {...args}>
          <Select.Value placeholder="Filter cabins..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Label>Discount</Select.Label>
          {filterOptions.map((item) => (
            <Select.Item
              key={item.value}
              size={args.size}
              inset={!item.icon}
              value={item.value}
            >
              {item.icon}
              <span>{item.label}</span>
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </div>
  ),
};

function ControlledDemo(args: SelectTriggerProps) {
  const [status, setStatus] = useState("checked-in");

  return (
    <div className="flex w-56 flex-col gap-3">
      <Select value={status} onValueChange={setStatus}>
        <Select.Trigger {...args}>
          <Select.Value placeholder="Filter status..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Item size={args.size} value="unconfirmed">
            Unconfirmed
          </Select.Item>
          <Select.Item size={args.size} value="checked-in">
            Checked in
          </Select.Item>
          <Select.Item size={args.size} value="checked-out">
            Checked out
          </Select.Item>
        </Select.Content>
      </Select>

      <div className="flex items-center justify-between text-xs text-cassini-muted-fg">
        <span>Value: {status || "none"}</span>
        <button
          type="button"
          onClick={() => setStatus("")}
          className="cursor-pointer underline hover:text-cassini-fg"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export const Controlled: Story = {
  render: (args) => <ControlledDemo {...args} />,
};
