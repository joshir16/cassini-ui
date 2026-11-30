import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { Table, type TableProps } from "./Table";

type CabinRow = {
  id: string;
  name: string;
  capacity: number;
  price: number;
  discount: number;
};

const sampleCabins: CabinRow[] = [
  { id: "001", name: "Cabin 001", capacity: 2, price: 250, discount: 0 },
  { id: "002", name: "Cabin 002", capacity: 4, price: 350, discount: 50 },
  { id: "003", name: "Cabin 003", capacity: 4, price: 300, discount: 25 },
  { id: "004", name: "Cabin 004", capacity: 6, price: 500, discount: 100 },
  { id: "005", name: "Cabin 005", capacity: 8, price: 750, discount: 150 },
];

type DemoTableProps = TableProps & {
  rows?: CabinRow[];
  footer?: ReactNode;
};

function DemoTable({
  rows = sampleCabins,
  footer,
  ...tableProps
}: DemoTableProps) {
  return (
    <Table {...tableProps}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Cabin</Table.Head>
          <Table.Head align="center">Capacity</Table.Head>
          <Table.Head align="right">Price</Table.Head>
          <Table.Head align="right">Discount</Table.Head>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {rows.map((cabin) => (
          <Table.Row key={cabin.id}>
            <Table.Cell className="font-medium">{cabin.name}</Table.Cell>
            <Table.Cell align="center">
              Up to {cabin.capacity} guests
            </Table.Cell>
            <Table.Cell align="right" className="tabular-nums">
              ${cabin.price.toFixed(2)}
            </Table.Cell>
            <Table.Cell align="right" className="tabular-nums">
              {cabin.discount > 0 ? `$${cabin.discount.toFixed(2)}` : "—"}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>

      {footer && <Table.Footer>{footer}</Table.Footer>}
    </Table>
  );
}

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
    hoverable: {
      control: "boolean",
    },
    stickyHeader: {
      control: "boolean",
    },
  },
  args: {
    variant: "default",
    size: "md",
    hoverable: false,
    stickyHeader: false,
  },
  render: (args) => <DemoTable {...args} />,
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------ CONTROLS ------------------------------- */

export const Default: Story = {};

/* ------------------------------- FOOTER -------------------------------- */

const totalPrice = sampleCabins.reduce((sum, c) => sum + c.price, 0);
const totalDiscount = sampleCabins.reduce((sum, c) => sum + c.discount, 0);

export const WithFooter: Story = {
  render: (args) => (
    <DemoTable
      {...args}
      footer={
        <Table.Row>
          <Table.Cell colSpan={2}>
            Total ({sampleCabins.length} cabins)
          </Table.Cell>
          <Table.Cell align="right" className="tabular-nums">
            ${totalPrice.toFixed(2)}
          </Table.Cell>
          <Table.Cell align="right" className="tabular-nums">
            ${totalDiscount.toFixed(2)}
          </Table.Cell>
        </Table.Row>
      }
    />
  ),
};

/* --------------------------- INTERACTIVE ROWS -------------------------- */

export const SelectableRows: Story = {
  args: {
    hoverable: true,
  },
  render: function SelectableRowsStory(args) {
    const [selectedIds, setSelectedIds] = useState<string[]>(["002"]);

    const allSelected = selectedIds.length === sampleCabins.length;

    function toggleRow(id: string) {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    }

    function toggleAll() {
      setSelectedIds(allSelected ? [] : sampleCabins.map((c) => c.id));
    }

    return (
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            <Table.Head className="w-10">
              <input
                type="checkbox"
                aria-label="Select all cabins"
                checked={allSelected}
                onChange={toggleAll}
              />
            </Table.Head>
            <Table.Head>Cabin</Table.Head>
            <Table.Head align="center">Capacity</Table.Head>
            <Table.Head align="right">Price</Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {sampleCabins.map((cabin) => {
            const isSelected = selectedIds.includes(cabin.id);
            return (
              <Table.Row
                key={cabin.id}
                selected={isSelected}
                onClick={() => toggleRow(cabin.id)}
                className="cursor-pointer"
              >
                <Table.Cell onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    aria-label={`Select ${cabin.name}`}
                    checked={isSelected}
                    onChange={() => toggleRow(cabin.id)}
                  />
                </Table.Cell>
                <Table.Cell className="font-medium">{cabin.name}</Table.Cell>
                <Table.Cell align="center">
                  Up to {cabin.capacity} guests
                </Table.Cell>
                <Table.Cell align="right" className="tabular-nums">
                  ${cabin.price.toFixed(2)}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>

        <Table.Footer>
          <Table.Row>
            <Table.Cell colSpan={4} className="text-xs text-grid-muted-fg">
              Selected: <strong>{selectedIds.length}</strong> of{" "}
              {sampleCabins.length} cabins
            </Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table>
    );
  },
};

/* ------------------------- SCROLL & STICKY HEADER ---------------------- */

const manyCabins: CabinRow[] = Array.from({ length: 15 }, (_, i) => ({
  id: String(i + 1).padStart(3, "0"),
  name: `Cabin ${String(i + 1).padStart(3, "0")}`,
  capacity: ((i % 4) + 1) * 2,
  price: 200 + i * 35,
  discount: i % 3 === 0 ? 50 : 0,
}));

export const StickyHeader: Story = {
  args: {
    stickyHeader: true,
    hoverable: true,
    wrapperClassName: "max-h-64 overflow-y-auto",
  },
  render: (args) => <DemoTable {...args} rows={manyCabins} />,
};

/* ----------------------------- EMPTY STATE ----------------------------- */

export const EmptyState: Story = {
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
        <Table.Row>
          <Table.Cell
            colSpan={4}
            align="center"
            className="py-10 text-grid-muted-fg"
          >
            No cabins found. Try adjusting your filters.
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};
