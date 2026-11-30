import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const tableVariants = cva("w-full border-collapse text-left text-sm", {
  variants: {
    variant: {
      default:
        "[&_tbody_tr]:border-b [&_tbody_tr]:border-grid-border [&_tbody_tr:last-child]:border-b-0",
      striped: "[&_tbody_tr:nth-child(even)]:bg-grid-muted/40",
      bordered:
        "[&_th]:border [&_td]:border [&_th]:border-grid-border [&_td]:border-grid-border",
      ghost: "[&_tbody_tr]:border-b [&_tbody_tr]:border-grid-border/60",
    },
    size: {
      sm: "[&_:where(th,td)]:px-3 [&_:where(th,td)]:py-2 text-xs",
      md: "[&_:where(th,td)]:px-4 [&_:where(th,td)]:py-3 text-sm",
      lg: "[&_:where(th,td)]:px-6 [&_:where(th,td)]:py-4 text-sm",
    },
    hoverable: {
      true: "[&_tbody_tr]:transition-colors [&_tbody_tr]:hover:bg-grid-muted/50",
      false: "",
    },
    stickyHeader: {
      true: "[&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10",
      false: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    hoverable: false,
    stickyHeader: false,
  },
});

const tableRowVariants = cva("", {
  variants: {
    selected: {
      true: "bg-grid-primary/10",
      false: "",
    },
  },
  defaultVariants: {
    selected: false,
  },
});

const tableCellVariants = cva("align-middle", {
  variants: {
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    align: "left",
  },
});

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
      className={cn(
        "w-full overflow-x-auto",
        variant !== "ghost" &&
          "rounded-lg border border-grid-border bg-grid-surface",
        wrapperClassName,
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
        "border-b border-grid-border bg-grid-muted/50 text-xs font-semibold uppercase tracking-wide text-grid-muted-fg",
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
    <tbody className={cn("text-grid-fg", className)} {...props}>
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
        "border-t border-grid-border bg-grid-muted/30 font-medium text-grid-fg",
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
