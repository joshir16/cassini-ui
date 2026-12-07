import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./Label";
import { Input } from "../input/Input";
import { Checkbox } from "../checkbox/Checkbox";

const meta = {
  title: "Primitives/Label",
  component: Label,
  parameters: {
    docs: {
      description: {
        component:
          "Accessible form label that automatically dims when wrapping or paired via `peer` with a disabled control.",
      },
    },
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Typography scale.",
      table: { defaultValue: { summary: "md" } },
    },
    children: { control: "text" },
  },
  args: {
    children: "Email address",
    size: "md",
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Label size="sm">Small label</Label>
      <Label size="md">Medium label</Label>
      <Label size="lg">Large label</Label>
    </div>
  ),
};

export const WithFormControls: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="story-email">Work email</Label>
        <Input id="story-email" type="email" placeholder="you@company.com" />
      </div>
      <Label className="cursor-pointer">
        <Checkbox defaultChecked />
        Enable notifications
      </Label>
      <Label>
        <Checkbox disabled />
        Disabled option (auto-dimmed)
      </Label>
    </div>
  ),
};
