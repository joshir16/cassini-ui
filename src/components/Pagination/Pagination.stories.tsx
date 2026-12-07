import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./Pagination";

const meta = {
  title: "Data & Navigation/Pagination",
  component: Pagination,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Compound pagination bar with automatic page clamping, item-range calculation, and shared `size`/`variant`/`disabled` context.",
      },
    },
  },
  argTypes: {
    totalItems: {
      control: "number",
      description: "Total item count used to derive pages and item range.",
    },
    pageSize: {
      control: "number",
      description: "Items per page.",
      table: { defaultValue: { summary: "10" } },
    },
    defaultPage: {
      control: "number",
      description: "Initial page in uncontrolled mode.",
      table: { defaultValue: { summary: "1" } },
    },
    variant: {
      control: "inline-radio",
      options: ["ghost", "outline"],
      description: "Shared button style for Previous and Next.",
      table: { defaultValue: { summary: "ghost" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Shared size for buttons and info text.",
      table: { defaultValue: { summary: "md" } },
    },
    disabled: {
      control: "boolean",
      description: "Disables all controls (e.g., while fetching).",
      table: { defaultValue: { summary: "false" } },
    },
    hideOnSinglePage: {
      control: "boolean",
      description: "Renders nothing when total pages is 1.",
      table: { defaultValue: { summary: "false" } },
    },
    onPageChange: { action: "pageChanged" },
  },
  args: {
    totalItems: 42,
    pageSize: 10,
    defaultPage: 1,
    variant: "outline",
    size: "md",
    disabled: false,
    hideOnSinglePage: false,
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: null,
    totalItems: 42,
    pageSize: 10,
    defaultPage: 1,
    variant: "outline",
    size: "md",
    disabled: false,
    hideOnSinglePage: false,
  },
  render: (args) => (
    <Pagination {...args}>
      <Pagination.Content justify="between">
        <Pagination.Info />
        <Pagination.Controls>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Current padded />
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  ),
};

export const IconOnlyCompact: Story = {
  args: {
    children: null,
    totalItems: 42,
    pageSize: 10,
    defaultPage: 1,
    variant: "outline",
    size: "md",
    disabled: false,
    hideOnSinglePage: false,
  },
  render: () => (
    <Pagination totalPages={8} defaultPage={3} variant="ghost" size="sm">
      <Pagination.Content justify="center">
        <Pagination.Controls>
          <Pagination.Previous />
          <Pagination.Current padded />
          <Pagination.Next />
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  ),
};

export const Controlled: Story = {
  args: {
    children: null,
    totalItems: 42,
    pageSize: 10,
    defaultPage: 1,
    variant: "outline",
    size: "md",
    disabled: false,
    hideOnSinglePage: false,
  },
  render: () => {
    const [page, setPage] = useState(1);

    return (
      <div className="flex flex-col gap-2">
        <Pagination
          page={page}
          onPageChange={setPage}
          totalItems={35}
          pageSize={10}
          variant="outline"
        >
          <Pagination.Content justify="between">
            <Pagination.Info />
            <Pagination.Controls>
              <Pagination.Previous>Prev</Pagination.Previous>
              <Pagination.Next>Next</Pagination.Next>
            </Pagination.Controls>
          </Pagination.Content>
        </Pagination>
        <p className="text-xs text-cassini-muted-fg">
          Controlled page state:{" "}
          <strong className="text-cassini-fg">{page}</strong>
        </p>
      </div>
    );
  },
};
