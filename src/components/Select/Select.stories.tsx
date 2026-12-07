import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";
import { Label } from "../label/Label";

const meta = {
  title: "Forms/Select",
  component: Select,
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Portal-rendered compound select with viewport-aware positioning, grouped options, and controlled or uncontrolled value state.",
      },
    },
  },
  argTypes: {
    defaultValue: {
      control: "text",
      description: "Initial selected value in uncontrolled mode.",
    },
    value: {
      control: false,
      description: "Controlled selected value.",
    },
    onValueChange: {
      action: "valueChanged",
      description: "Callback fired when an option is selected.",
    },
  },
  args: {
    defaultValue: "react",
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: null,
    defaultValue: "react",
  },
  render: ({ ...args }) => (
    <Select {...args}>
      <Select.Trigger>
        <Select.Value placeholder="Choose a framework..." />
      </Select.Trigger>
      <Select.Content>
        <Select.Item value="react">React 19</Select.Item>
        <Select.Item value="next">Next.js</Select.Item>
        <Select.Item value="vite">Vite</Select.Item>
        <Select.Item value="astro">Astro</Select.Item>
      </Select.Content>
    </Select>
  ),
};

export const GroupedWithLabels: Story = {
  args: {
    children: null,
    defaultValue: "react",
  },
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label>Deployment Region</Label>
      <Select defaultValue="ap-south-1">
        <Select.Trigger>
          <Select.Value placeholder="Select a region..." />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>Asia Pacific</Select.Label>
            <Select.Item value="ap-south-1">Mumbai (ap-south-1)</Select.Item>
            <Select.Item value="ap-southeast-1">
              Singapore (ap-southeast-1)
            </Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group>
            <Select.Label>Europe</Select.Label>
            <Select.Item value="eu-central-1">
              Frankfurt (eu-central-1)
            </Select.Item>
            <Select.Item value="eu-west-1">Ireland (eu-west-1)</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select>
    </div>
  ),
};

export const TriggerVariantsAndSizes: Story = {
  args: {
    children: null,
    defaultValue: "react",
  },
  render: () => (
    <div className="flex flex-col gap-3">
      <Select defaultValue="sm">
        <Select.Trigger size="sm">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item size="sm" value="sm">
            Small trigger
          </Select.Item>
        </Select.Content>
      </Select>

      <Select defaultValue="md">
        <Select.Trigger size="md" variant="default">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item size="md" value="md">
            Medium default
          </Select.Item>
        </Select.Content>
      </Select>

      <Select>
        <Select.Trigger size="lg" variant="error">
          <Select.Value placeholder="Error variant..." />
        </Select.Trigger>
        <Select.Content>
          <Select.Item size="lg" value="fix">
            Select a valid option
          </Select.Item>
        </Select.Content>
      </Select>

      <Select defaultValue="ghost">
        <Select.Trigger variant="ghost">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="ghost">Ghost trigger</Select.Item>
        </Select.Content>
      </Select>
    </div>
  ),
};

export const Controlled: Story = {
  args: {
    children: null,
    defaultValue: "react",
  },
  render: () => {
    const [status, setStatus] = useState("checked-in");

    return (
      <div className="flex flex-col gap-3">
        <Select value={status} onValueChange={setStatus}>
          <Select.Trigger>
            <Select.Value placeholder="Filter by status..." />
          </Select.Trigger>
          <Select.Content>
            <Select.Item value="all">All bookings</Select.Item>
            <Select.Item value="checked-in">Checked in</Select.Item>
            <Select.Item value="unconfirmed">Unconfirmed</Select.Item>
          </Select.Content>
        </Select>
        <p className="text-xs text-cassini-muted-fg">
          Selected value: <code className="text-cassini-fg">{status}</code>
        </p>
      </div>
    );
  },
};
