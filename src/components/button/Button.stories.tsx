import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Spinner } from "../spinner/Spinner";

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

const meta = {
  title: "Primitives/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Versatile action button supporting 6 visual variants, text and icon-only sizes, and polymorphic rendering via `asChild`.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger", "link"],
      description: "Visual style of the button.",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "icon-sm", "icon", "icon-lg"],
      description: "Dimensions and padding preset.",
      table: { defaultValue: { summary: "md" } },
    },
    asChild: {
      control: false,
      description:
        "Merges button styles and props onto its single child element via Radix Slot. See the AsChildLink story.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: "boolean",
      description: "Disables interaction and reduces opacity.",
      table: { defaultValue: { summary: "false" } },
    },
    children: { control: "text" },
  },
  args: {
    children: "Save changes",
    variant: "primary",
    size: "md",
    disabled: false,
    asChild: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-sm" variant="outline" aria-label="Add small">
        <PlusIcon />
      </Button>
      <Button size="icon" variant="outline" aria-label="Add medium">
        <PlusIcon />
      </Button>
      <Button size="icon-lg" variant="outline" aria-label="Add large">
        <PlusIcon />
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <PlusIcon />
        New project
      </Button>
      <Button disabled>
        <Spinner variant="current" size="sm" />
        Saving...
      </Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>
    </div>
  ),
};

export const AsChildLink: Story = {
  render: () => (
    <Button asChild variant="outline">
      <a
        href="https://github.com/joshir16/cassini-ui"
        target="_blank"
        rel="noreferrer"
      >
        View on GitHub
      </a>
    </Button>
  ),
};
