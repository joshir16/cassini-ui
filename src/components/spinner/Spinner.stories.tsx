import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "./Spinner";
import { Button } from "../button/Button";

const meta = {
  title: "Primitives/Spinner",
  component: Spinner,
  parameters: {
    docs: {
      description: {
        component:
          "Accessible loading indicator built with the custom `spinner-ring` utility and reduced-motion support.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "current", "muted"],
      description: "Stroke color token (`current` inherits text color).",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg", "xl"],
      description: "Diameter and ring thickness.",
      table: { defaultValue: { summary: "md" } },
    },
    "aria-label": {
      control: "text",
      description: "Accessible status announcement for screen readers.",
      table: { defaultValue: { summary: "Loading" } },
    },
  },
  args: {
    variant: "primary",
    size: "md",
    "aria-label": "Loading",
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner variant="primary" />
      <Spinner variant="muted" />
      <span className="text-cassini-success">
        <Spinner variant="current" />
      </span>
      <span className="text-cassini-danger-text">
        <Spinner variant="current" />
      </span>
    </div>
  ),
};

export const InsideButton: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button disabled>
        <Spinner variant="current" size="sm" />
        Submitting
      </Button>
      <Button variant="outline" disabled>
        <Spinner variant="current" size="sm" />
        Syncing
      </Button>
    </div>
  ),
};
