import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import {
  tableVariants,
  tableRowVariants,
  tableCellVariants,
} from "./Table.variants";

/************************************************************************************************** */
/*                                                                                                  */
/************************************************************************************************** */

export type TableProps = ComponentProps<"table"> &
  VariantProps<typeof tableVariants> & {
    wrapperClassName?: string;
  };

function TableRoot({
  variant,
  size,
  hoverable,
  stickyHeader,
  className,
  wrapperClassName,
  children,
  ...props
}: TableProps) {
  return (
    <div
      tabIndex={0}
      className={cn(
        "w-full overflow-x-auto rounded-cassini border border-cassini-border bg-cassini-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg",
        wrapperClassName, // keep your existing wrapper class prop name here
      )}
    >
      <table
        className={cn(
          tableVariants({ variant, size, hoverable, stickyHeader }),
          className,
        )}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

/************************************************************************************************** */

export type TableHeaderProps = ComponentProps<"thead">;

function TableHeader({ children, className, ...props }: TableHeaderProps) {
  return (
    <thead
      className={cn(
        "border-b border-cassini-border bg-cassini-muted text-xs font-semibold uppercase tracking-wide text-cassini-muted-fg",
        className,
      )}
      {...props}
    >
      {children}
    </thead>
  );
}

/************************************************************************************************** */

export type TableBodyProps = ComponentProps<"tbody">;

function TableBody({ children, className, ...props }: TableBodyProps) {
  return (
    <tbody className={cn("text-cassini-fg", className)} {...props}>
      {children}
    </tbody>
  );
}

/************************************************************************************************** */

export type TableRowProps = ComponentProps<"tr"> &
  VariantProps<typeof tableRowVariants>;

function TableRow({ children, className, selected, ...props }: TableRowProps) {
  return (
    <tr className={cn(tableRowVariants({ selected }), className)} {...props}>
      {children}
    </tr>
  );
}

/************************************************************************************************** */

export type TableHeadProps = ComponentProps<"th"> &
  VariantProps<typeof tableCellVariants>;

function TableHead({ children, align, className, ...props }: TableHeadProps) {
  return (
    <th className={cn(tableCellVariants({ align }), className)} {...props}>
      {children}
    </th>
  );
}

/************************************************************************************************** */

export type TableCellProps = ComponentProps<"td"> &
  VariantProps<typeof tableCellVariants>;

function TableCell({ children, align, className, ...props }: TableCellProps) {
  return (
    <td className={cn(tableCellVariants({ align }), className)} {...props}>
      {children}
    </td>
  );
}

/************************************************************************************************** */

export type TableFooterProps = ComponentProps<"tfoot">;

function TableFooter({ children, className, ...props }: TableFooterProps) {
  return (
    <tfoot
      className={cn(
        "border-t border-cassini-border bg-cassini-muted/30 font-medium text-cassini-fg",
        className,
      )}
      {...props}
    >
      {children}
    </tfoot>
  );
}

/************************************************************************************************** */

TableRoot.Header = TableHeader;
TableRoot.Body = TableBody;
TableRoot.Row = TableRow;
TableRoot.Head = TableHead;
TableRoot.Cell = TableCell;
TableRoot.Footer = TableFooter;

export const Table = TableRoot;
