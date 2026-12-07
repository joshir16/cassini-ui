import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileInput } from "./FileInput";
import { Label } from "../label/Label";

const meta = {
  title: "Forms/FileInput",
  component: FileInput,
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
          "Styled native file picker with `primary` and `outline` trigger button variants.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "outline"],
      description: "Style of the embedded file-chooser button.",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Button height and text size.",
      table: { defaultValue: { summary: "md" } },
    },
    accept: {
      control: "text",
      description:
        "Accepted file MIME types or extensions (e.g., `image/*,.pdf`).",
    },
    multiple: {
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
    "aria-label": {
      control: "text",
      description:
        "Accessible name when not paired with a visible `<Label>` element.",
    },
  },
  args: {
    variant: "primary",
    size: "md",
    multiple: false,
    disabled: false,
    "aria-invalid": false,
    "aria-label": "Upload file",
  },
} satisfies Meta<typeof FileInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file-primary">Primary button</Label>
        <FileInput id="file-primary" variant="primary" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file-outline">Outline button</Label>
        <FileInput id="file-outline" variant="outline" />
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <FileInput size="sm" variant="outline" aria-label="Small file input" />
      <FileInput size="md" variant="outline" aria-label="Medium file input" />
      <FileInput size="lg" variant="outline" aria-label="Large file input" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file-images">Images only (multiple)</Label>
        <FileInput id="file-images" accept="image/*" multiple />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file-invalid">Invalid</Label>
        <FileInput id="file-invalid" aria-invalid={true} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file-disabled">Disabled</Label>
        <FileInput id="file-disabled" disabled />
      </div>
    </div>
  ),
};
