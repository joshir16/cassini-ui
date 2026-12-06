import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "peer shrink-0 cursor-pointer appearance-none border border-grid-border bg-grid-surface shadow-xs transition duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grid-ring focus-visible:ring-offset-2 focus-visible:ring-offset-grid-bg disabled:pointer-events-none disabled:bg-grid-muted aria-invalid:border-grid-danger aria-invalid:focus-visible:ring-grid-danger",
  {
    variants: {
      variant: {
        default:
          "hover:border-grid-primary/70 checked:border-grid-primary checked:bg-grid-primary checked:hover:border-grid-primary-hover checked:hover:bg-grid-primary-hover",
        soft: "hover:border-grid-primary/70 checked:border-grid-primary checked:bg-grid-primary/15 checked:hover:bg-grid-primary/20",
      },
      size: {
        sm: "size-4 rounded-[4px]",
        md: "size-5 rounded-[5px]",
        lg: "size-6 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const checkmarkVariants = cva(
  "pointer-events-none absolute scale-50 opacity-0 transition duration-150 ease-out peer-checked:scale-100 peer-checked:opacity-100",
  {
    variants: {
      variant: {
        default: "text-grid-primary-fg",
        soft: "text-grid-primary",
      },
      size: {
        sm: "size-3",
        md: "size-3.5",
        lg: "size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
