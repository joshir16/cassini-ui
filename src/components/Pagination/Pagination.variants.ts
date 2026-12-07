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
  "inline-flex cursor-pointer select-none items-center justify-center rounded-cassini border font-medium leading-none tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:block [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ghost:
          "border-transparent bg-transparent text-cassini-fg hover:bg-cassini-muted disabled:hover:bg-transparent aria-disabled:hover:bg-transparent",
        outline:
          "border-cassini-border bg-cassini-surface text-cassini-surface-fg shadow-xs hover:bg-cassini-muted disabled:hover:bg-cassini-surface aria-disabled:hover:bg-cassini-surface",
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
      // Icon-only square buttons ("<", ">")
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
      size: "md",
      hasLabel: false,
    },
  },
);

export const paginationTextVariants = cva(
  "select-none tabular-nums text-cassini-muted-fg [&_strong]:font-medium [&_strong]:text-cassini-fg",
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
