import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";
import { Label } from "../label/Label";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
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
          "Vertically resizable multi-line text input matching `Input` tokens and `aria-invalid` error styling.",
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
      description: "Minimum height, padding, and text size.",
      table: { defaultValue: { summary: "md" } },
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
    placeholder: "Write a short description...",
    disabled: false,
    "aria-invalid": false,
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Textarea size="sm" placeholder="Small textarea" />
      <Textarea size="md" placeholder="Medium textarea (default)" />
      <Textarea size="lg" placeholder="Large textarea" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ta-invalid">Bio</Label>
        <Textarea
          id="ta-invalid"
          aria-invalid={true}
          defaultValue="Too short"
        />
        <p className="text-xs text-cassini-danger-text">
          Bio must be at least 20 characters.
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ta-disabled">Notes</Label>
        <Textarea
          id="ta-disabled"
          disabled
          defaultValue="Locked for editing."
        />
      </div>
    </div>
  ),
};
