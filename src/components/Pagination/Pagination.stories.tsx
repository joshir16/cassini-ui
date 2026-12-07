import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, type PaginationRootProps } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    children: { table: { disable: true } },
    variant: {
      control: "select",
      options: ["ghost", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    children: null,
    variant: "ghost",
    size: "md",
    disabled: false,
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SandwichedInfo: Story = {
  render: (args) => (
    <Pagination {...args} totalItems={42} pageSize={10}>
      <Pagination.Content>
        <Pagination.Controls>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Info padded />
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  ),
};

export const Compact: Story = {
  args: {
    variant: "outline",
    size: "sm",
  },
  render: (args) => (
    <Pagination {...args} totalItems={42} pageSize={10}>
      <Pagination.Content>
        <Pagination.Controls>
          <Pagination.Previous />
          <Pagination.Current padded />
          <Pagination.Next />
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  ),
};

function ControlledFooterDemo(args: PaginationRootProps) {
  const [page, setPage] = useState(2);

  return (
    <div className="flex w-120 flex-col gap-3">
      <Pagination
        {...args}
        totalItems={42}
        pageSize={10}
        page={page}
        onPageChange={setPage}
      >
        <Pagination.Content justify="between">
          <Pagination.Info />
          <Pagination.Controls>
            <Pagination.Previous>Previous</Pagination.Previous>
            <Pagination.Next>Next</Pagination.Next>
          </Pagination.Controls>
        </Pagination.Content>
      </Pagination>

      <div className="flex items-center justify-between text-xs text-cassini-muted-fg">
        <span>External state: page {page}</span>
        <button
          type="button"
          onClick={() => setPage(1)}
          className="cursor-pointer underline hover:text-cassini-fg"
        >
          Reset to page 1
        </button>
      </div>
    </div>
  );
}

export const TableFooterControlled: Story = {
  render: (args) => <ControlledFooterDemo {...args} />,
};
