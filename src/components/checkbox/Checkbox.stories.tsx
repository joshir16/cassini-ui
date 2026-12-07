import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";
import { Label } from "../label/Label";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          "Custom-styled native checkbox with animated SVG checkmark, `default` and `soft` variants, and `aria-invalid` styling.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "soft"],
      description: "Checked fill style (`default` solid or `soft` tinted).",
      table: { defaultValue: { summary: "default" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Box and checkmark dimensions.",
      table: { defaultValue: { summary: "md" } },
    },
    defaultChecked: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-invalid": {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    variant: "default",
    size: "md",
    defaultChecked: true,
    disabled: false,
    "aria-invalid": false,
    "aria-label": "Accept terms",
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Label className="cursor-pointer">
        <Checkbox variant="default" defaultChecked />
        Default
      </Label>
      <Label className="cursor-pointer">
        <Checkbox variant="soft" defaultChecked />
        Soft
      </Label>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Label size="sm" className="cursor-pointer">
        <Checkbox size="sm" defaultChecked />
        Small
      </Label>
      <Label size="md" className="cursor-pointer">
        <Checkbox size="md" defaultChecked />
        Medium
      </Label>
      <Label size="lg" className="cursor-pointer">
        <Checkbox size="lg" defaultChecked />
        Large
      </Label>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Label className="cursor-pointer">
        <Checkbox />
        Unchecked
      </Label>
      <Label className="cursor-pointer">
        <Checkbox defaultChecked />
        Checked
      </Label>
      <Label className="cursor-pointer">
        <Checkbox aria-invalid={true} />
        Invalid (required)
      </Label>
      <Label>
        <Checkbox disabled />
        Disabled unchecked
      </Label>
      <Label>
        <Checkbox disabled defaultChecked />
        Disabled checked
      </Label>
    </div>
  ),
};
