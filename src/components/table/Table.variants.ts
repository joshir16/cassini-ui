import { cva } from "class-variance-authority";

export const tableVariants = cva(
  "w-full border-collapse text-left text-grid-fg tabular-nums",
  {
    variants: {
      variant: {
        default:
          "[&_:where(tbody_tr)]:border-b [&_:where(tbody_tr)]:border-grid-border [&_:where(tbody_tr:last-child)]:border-b-0",
        striped: "[&_:where(tbody_tr:nth-child(even))]:bg-grid-muted/35",
        bordered:
          "[&_:where(th,td)]:border [&_:where(th,td)]:border-grid-border",
        ghost:
          "[&_:where(tbody_tr)]:border-b [&_:where(tbody_tr)]:border-grid-border/50 [&_:where(tbody_tr:last-child)]:border-b-0",
      },
      size: {
        sm: "text-xs [&_:where(th,td)]:px-3 [&_:where(th,td)]:py-2",
        md: "text-sm [&_:where(th,td)]:px-4 [&_:where(th,td)]:py-3",
        lg: "text-sm [&_:where(th,td)]:px-6 [&_:where(th,td)]:py-4",
      },
      hoverable: {
        true: "[&_:where(tbody_tr)]:transition-colors [&_:where(tbody_tr)]:hover:bg-grid-muted/60",
        false: "",
      },
      stickyHeader: {
        true: "[&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10 [&_thead]:bg-grid-surface",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      hoverable: false,
      stickyHeader: false,
    },
  },
);

export const tableRowVariants = cva("", {
  variants: {
    selected: {
      true: "bg-grid-primary/10 hover:bg-grid-primary/15",
      false: "",
    },
  },
  defaultVariants: {
    selected: false,
  },
});

export const tableCellVariants = cva("align-middle", {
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
