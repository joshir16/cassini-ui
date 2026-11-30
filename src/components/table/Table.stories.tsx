import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "./Table";

const cabins = [
  { id: "001", name: "Cabin 001", capacity: 2, price: 250, discount: 0 },
  { id: "002", name: "Cabin 002", capacity: 4, price: 350, discount: 50 },
  { id: "003", name: "Cabin 003", capacity: 6, price: 500, discount: 100 },
  { id: "004", name: "Cabin 004", capacity: 8, price: 750, discount: 150 },
];

const meta = {
  title: "Components/Table",
  component: Table,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "striped", "bordered", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    hoverable: { control: "boolean" },
    stickyHeader: { control: "boolean" },
  },
  args: {
    variant: "default",
    size: "md",
    hoverable: false,
    stickyHeader: false,
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Cabin</Table.Head>
          <Table.Head align="center">Capacity</Table.Head>
          <Table.Head align="right">Price</Table.Head>
          <Table.Head align="right">Discount</Table.Head>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {cabins.map((cabin) => (
          <Table.Row key={cabin.id}>
            <Table.Cell className="font-medium">{cabin.name}</Table.Cell>
            <Table.Cell align="center">{cabin.capacity} guests</Table.Cell>
            <Table.Cell align="right" className="tabular-nums">
              ${cabin.price}
            </Table.Cell>
            <Table.Cell align="right" className="tabular-nums">
              {cabin.discount ? `$${cabin.discount}` : "—"}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>

      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={2}>Total ({cabins.length} cabins)</Table.Cell>
          <Table.Cell align="right" className="tabular-nums">
            $1,850
          </Table.Cell>
          <Table.Cell align="right" className="tabular-nums">
            $300
          </Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  ),
};

export const StickyHeader: Story = {
  args: {
    stickyHeader: true,
    hoverable: true,
    wrapperClassName: "max-h-64 overflow-y-auto",
  },
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Cabin</Table.Head>
          <Table.Head align="center">Capacity</Table.Head>
          <Table.Head align="right">Price</Table.Head>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {Array.from({ length: 12 }, (_, i) => (
          <Table.Row key={i} selected={i === 2}>
            <Table.Cell className="font-medium">
              Cabin {String(i + 1).padStart(3, "0")}
            </Table.Cell>
            <Table.Cell align="center">{((i % 4) + 1) * 2} guests</Table.Cell>
            <Table.Cell align="right" className="tabular-nums">
              ${200 + i * 35}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
};
