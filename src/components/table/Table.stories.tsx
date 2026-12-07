import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "./Table";
import { Badge } from "../badge/Badge";

const invoices = [
  { id: "INV-001", customer: "Acme Corp", status: "Paid", amount: "$1,250.00" },
  {
    id: "INV-002",
    customer: "Orbit Labs",
    status: "Pending",
    amount: "$840.00",
  },
  {
    id: "INV-003",
    customer: "Nebula Systems",
    status: "Overdue",
    amount: "$2,100.00",
  },
  {
    id: "INV-004",
    customer: "Vega Studio",
    status: "Paid",
    amount: "$620.00",
  },
];

const meta = {
  title: "Data & Navigation/Table",
  component: Table,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Responsive compound data table with horizontal scroll wrapper, 4 visual variants, row selection, hover highlights, and sticky headers.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "striped", "bordered", "ghost"],
      description: "Border and row striping style.",
      table: { defaultValue: { summary: "default" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Cell padding and font size.",
      table: { defaultValue: { summary: "md" } },
    },
    hoverable: {
      control: "boolean",
      description: "Highlights body rows on hover.",
      table: { defaultValue: { summary: "false" } },
    },
    stickyHeader: {
      control: "boolean",
      description: "Pins `<thead>` to the top during vertical scrolling.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    variant: "default",
    size: "md",
    hoverable: true,
    stickyHeader: false,
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Invoice</Table.Head>
          <Table.Head>Customer</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head align="right">Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {invoices.map((inv, idx) => (
          <Table.Row key={inv.id} selected={idx === 1}>
            <Table.Cell className="font-medium">{inv.id}</Table.Cell>
            <Table.Cell>{inv.customer}</Table.Cell>
            <Table.Cell>
              <Badge
                size="sm"
                variant={
                  inv.status === "Paid"
                    ? "success"
                    : inv.status === "Pending"
                      ? "warning"
                      : "danger"
                }
              >
                {inv.status}
              </Badge>
            </Table.Cell>
            <Table.Cell align="right">{inv.amount}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={3}>Total</Table.Cell>
          <Table.Cell align="right">$4,810.00</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  ),
};

export const StripedAndBordered: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Table variant="striped" size="sm" hoverable>
        <Table.Header>
          <Table.Row>
            <Table.Head>ID</Table.Head>
            <Table.Head>Customer</Table.Head>
            <Table.Head align="right">Amount</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {invoices.map((inv) => (
            <Table.Row key={inv.id}>
              <Table.Cell>{inv.id}</Table.Cell>
              <Table.Cell>{inv.customer}</Table.Cell>
              <Table.Cell align="right">{inv.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>

      <Table variant="bordered" size="sm">
        <Table.Header>
          <Table.Row>
            <Table.Head>ID</Table.Head>
            <Table.Head>Customer</Table.Head>
            <Table.Head align="right">Amount</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {invoices.slice(0, 2).map((inv) => (
            <Table.Row key={inv.id}>
              <Table.Cell>{inv.id}</Table.Cell>
              <Table.Cell>{inv.customer}</Table.Cell>
              <Table.Cell align="right">{inv.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  ),
};
