import { cva } from "class-variance-authority";

export const selectTriggerVariants = cva(
  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-grid-surface text-grid-fg transition-colors focus:outline-none focus:ring-2 focus:ring-grid-border disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-grid-border hover:bg-grid-muted/50",
        error: "border-grid-danger focus:ring-grid-danger/30",
      },
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3 text-sm",
        lg: "h-11 px-3.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const selectContentVariants = cva(
  "fixed top-0 left-0 z-50 flex max-h-60 flex-col overflow-y-auto rounded-lg border border-grid-border bg-grid-surface p-1 text-grid-fg shadow-lg focus:outline-none",
);

export const selectItemVariants = cva(
  "flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-md text-left outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      selected: {
        true: "bg-grid-muted font-medium text-grid-fg",
        false: "text-grid-fg hover:bg-grid-muted/70 focus:bg-grid-muted/70",
      },
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3 text-sm",
        lg: "h-11 px-3.5 text-base",
      },
    },
    defaultVariants: {
      selected: false,
      size: "md",
    },
  },
);

export const selectLabelVariants = cva(
  "px-2.5 py-1.5 text-xs font-semibold text-grid-muted-fg",
);

export const selectSeparatorVariants = cva("-mx-1 my-1 h-px bg-grid-border");
