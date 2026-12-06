import { cva } from "class-variance-authority";

export const selectTriggerVariants = cva(
  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-grid border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grid-ring focus-visible:ring-offset-2 focus-visible:ring-offset-grid-bg disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-grid-danger aria-invalid:focus-visible:ring-grid-danger [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-grid-border bg-grid-surface text-grid-surface-fg shadow-xs hover:border-grid-fg/30",
        error:
          "border-grid-danger bg-grid-surface text-grid-surface-fg shadow-xs focus-visible:ring-grid-danger",
        ghost:
          "border-transparent bg-transparent text-grid-fg hover:bg-grid-muted",
      },
      size: {
        sm: "h-8 px-2.5 text-xs [&_svg]:size-3.5",
        md: "h-9 px-3 text-sm [&_svg]:size-4",
        lg: "h-10 px-3.5 text-base [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const selectChevronVariants = cva(
  "shrink-0 text-grid-muted-fg transition-transform duration-200 ease-out",
  {
    variants: {
      open: {
        true: "rotate-180 text-grid-fg",
        false: "rotate-0",
      },
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-4",
      },
    },
    defaultVariants: {
      open: false,
      size: "md",
    },
  },
);

export const selectValueVariants = cva(
  "flex min-w-0 flex-1 items-center gap-2 [&>span]:truncate [&_svg]:shrink-0",
  {
    variants: {
      isPlaceholder: {
        true: "text-grid-muted-fg",
        false: "text-grid-fg",
      },
    },
    defaultVariants: {
      isPlaceholder: false,
    },
  },
);

export const selectContentVariants = cva(
  "fixed z-50 max-h-100 overflow-y-auto rounded-grid border border-grid-border bg-grid-surface p-1 text-grid-surface-fg shadow-lg focus:outline-none",
);

export const selectItemVariants = cva(
  "flex w-full cursor-pointer select-none items-center gap-2 rounded-[calc(var(--radius-grid)-2px)] text-left outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      selected: {
        true: "bg-grid-primary/10 font-medium text-grid-primary hover:bg-grid-primary/15 focus:bg-grid-primary/15",
        false: "text-grid-fg hover:bg-grid-muted focus:bg-grid-muted",
      },
      size: {
        sm: "h-7 px-2.5 text-xs [&_svg]:size-3.5",
        md: "h-8 px-3 text-sm [&_svg]:size-4",
        lg: "h-9 px-3.5 text-base [&_svg]:size-4",
      },
      inset: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { size: "sm", inset: true, className: "pl-8" }, // 2.5 + 3.5 + 2
      { size: "md", inset: true, className: "pl-9" }, // 3 + 4 + 2
      { size: "lg", inset: true, className: "pl-9.5" }, // 3.5 + 4 + 2
    ],
    defaultVariants: {
      selected: false,
      size: "md",
      inset: false,
    },
  },
);

export const selectItemContentVariants = cva(
  "flex min-w-0 flex-1 items-center [&>span]:truncate",
  {
    variants: {
      align: {
        left: "justify-start",
        right: "justify-end",
        between: "justify-between",
      },
      gap: {
        sm: "gap-1.5",
        md: "gap-2",
        lg: "gap-3",
      },
    },
    defaultVariants: {
      align: "left",
      gap: "md",
    },
  },
);

export const selectCheckmarkVariants = cva(
  "flex size-4 shrink-0 items-center justify-center text-grid-primary transition-opacity duration-150",
  {
    variants: {
      visible: {
        true: "opacity-100",
        false: "opacity-0",
      },
    },
    defaultVariants: {
      visible: false,
    },
  },
);

export const selectLabelVariants = cva(
  "select-none px-2.5 py-1.5 text-xs font-medium text-grid-muted-fg",
  {
    variants: {
      inset: {
        true: "pl-9",
        false: "",
      },
    },
    defaultVariants: {
      inset: false,
    },
  },
);

export const selectSeparatorVariants = cva("-mx-1 my-1 h-px bg-grid-border");
