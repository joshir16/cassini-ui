import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

function DotIcon() {
  return (
    <svg viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="3" />
    </svg>
  );
}

const meta = {
  title: "Primitives/Badge",
  component: Badge,
  parameters: {
    docs: {
      description: {
        component:
          "Compact pill badge for statuses, counts, and labels with semantic color variants.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "primary", "success", "warning", "danger"],
      description: "Semantic color theme.",
      table: { defaultValue: { summary: "neutral" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md"],
      description: "Padding and font size.",
      table: { defaultValue: { summary: "md" } },
    },
    children: { control: "text" },
  },
  args: {
    children: "Active",
    variant: "neutral",
    size: "md",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="sm" variant="primary">
        Small
      </Badge>
      <Badge size="md" variant="primary">
        Medium
      </Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">
        <DotIcon />
        Operational
      </Badge>
      <Badge variant="warning">
        <DotIcon />
        Degraded
      </Badge>
      <Badge variant="danger">
        <DotIcon />
        Offline
      </Badge>
    </div>
  ),
};
