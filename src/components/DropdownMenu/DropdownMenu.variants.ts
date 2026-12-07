import { cva } from "class-variance-authority";

export const dropdownContentVariants = cva(
  "fixed top-0 left-0 z-50 flex flex-col overflow-hidden rounded-grid border border-grid-border bg-grid-surface p-1 text-grid-surface-fg shadow-lg focus:outline-none",
  {
    variants: {
      size: {
        sm: "min-w-36 text-xs",
        md: "min-w-48 text-sm",
        lg: "min-w-60 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const dropdownItemVariants = cva(
  "flex w-full cursor-pointer select-none items-center gap-2 rounded-[calc(var(--radius-grid)-2px)] px-2.5 py-1.5 text-left outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "text-grid-fg hover:bg-grid-muted focus:bg-grid-muted [&_svg:not([class*='text-'])]:text-grid-muted-fg",
        warning:
          "text-grid-warning hover:bg-grid-warning/10 focus:bg-grid-warning/10",
        danger:
          "text-grid-danger-text hover:bg-grid-danger/10 focus:bg-grid-danger/10",
      },
      inset: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      inset: false,
    },
  },
);
