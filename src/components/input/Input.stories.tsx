import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";
import { Label } from "../label/Label";

const meta = {
  title: "Forms/Input",
  component: Input,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Single-line text input with focus ring, disabled styling, and native `aria-invalid` error state support.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default"],
      description: "Visual style variant.",
      table: { defaultValue: { summary: "default" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Input height, horizontal padding, and text size.",
      table: { defaultValue: { summary: "md" } },
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "url"],
      description: "Native HTML input type.",
      table: { defaultValue: { summary: "text" } },
    },
    placeholder: { control: "text" },
    disabled: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-invalid": {
      control: "boolean",
      description: "Applies danger border and focus ring when `true`.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    variant: "default",
    size: "md",
    type: "text",
    placeholder: "Enter your username...",
    disabled: false,
    "aria-invalid": false,
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Input size="sm" placeholder="Small input" />
      <Input size="md" placeholder="Medium input (default)" />
      <Input size="lg" placeholder="Large input" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-default">Default</Label>
        <Input id="input-default" placeholder="Rishabh Joshi" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-invalid">Invalid</Label>
        <Input
          id="input-invalid"
          aria-invalid={true}
          defaultValue="invalid-email"
        />
        <p className="text-xs text-cassini-danger-text">
          Please enter a valid email address.
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-disabled">Disabled</Label>
        <Input id="input-disabled" disabled defaultValue="Read-only value" />
      </div>
    </div>
  ),
};
