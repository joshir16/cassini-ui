import { cva } from "class-variance-authority";

export const paginationContentVariants = cva("flex w-full items-center", {
  variants: {
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    },
    gap: {
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
    },
  },
  defaultVariants: {
    justify: "center",
    gap: "md",
  },
});

export const paginationControlsVariants = cva("flex items-center", {
  variants: {
    gap: {
      xs: "gap-1",
      sm: "gap-1.5",
      md: "gap-2",
    },
  },
  defaultVariants: {
    gap: "xs",
  },
});

export const paginationButtonVariants = cva(
  "inline-flex cursor-pointer select-none items-center justify-center rounded-grid border font-medium leading-none tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-grid-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:block [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ghost: "",
        outline: "",
      },
      active: {
        true: "",
        false: "",
      },
      size: {
        sm: "h-8 text-xs [&_svg]:size-3.5",
        md: "h-9 text-sm [&_svg]:size-4",
        lg: "h-10 text-base [&_svg]:size-4",
      },
      hasLabel: {
        true: "gap-1 [&_svg]:translate-y-px",
        false: "",
      },
    },
    compoundVariants: [
      // Inactive styles
      {
        variant: "ghost",
        active: false,
        className:
          "border-transparent bg-transparent text-grid-fg hover:bg-grid-muted",
      },
      {
        variant: "outline",
        active: false,
        className:
          "border-grid-border bg-grid-surface text-grid-surface-fg hover:bg-grid-muted",
      },

      // Active pill styles
      {
        variant: "ghost",
        active: true,
        className:
          "border-grid-border bg-grid-muted font-semibold text-grid-fg shadow-xs",
      },
      {
        variant: "outline",
        active: true,
        className:
          "border-grid-primary bg-grid-primary/15 font-semibold text-grid-primary",
      },

      // Square buttons (page numbers + icon-only First/Prev/Next/Last)
      { size: "sm", hasLabel: false, className: "min-w-8 px-1.5" },
      { size: "md", hasLabel: false, className: "min-w-9 px-2" },
      { size: "lg", hasLabel: false, className: "min-w-10 px-2.5" },

      // Labeled buttons ("< Previous", "Next >")
      { size: "sm", hasLabel: true, className: "px-2.5" },
      { size: "md", hasLabel: true, className: "px-3" },
      { size: "lg", hasLabel: true, className: "px-3.5" },
    ],
    defaultVariants: {
      variant: "ghost",
      active: false,
      size: "md",
      hasLabel: false,
    },
  },
);

export const paginationEllipsisVariants = cva(
  "inline-flex select-none items-center justify-center text-grid-muted-fg [&_svg]:shrink-0",
  {
    variants: {
      size: {
        sm: "size-8 [&_svg]:size-3.5",
        md: "size-9 [&_svg]:size-4",
        lg: "size-10 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const paginationTextVariants = cva(
  "select-none tabular-nums text-grid-muted-fg [&_strong]:font-medium [&_strong]:text-grid-fg",
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
      padded: {
        true: "px-2",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      padded: false,
    },
  },
);
