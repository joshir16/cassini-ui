import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "peer shrink-0 cursor-pointer appearance-none border border-cassini-border bg-cassini-surface shadow-xs transition duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-cassini-danger aria-invalid:focus-visible:ring-cassini-danger",
  {
    variants: {
      variant: {
        default:
          "hover:border-cassini-primary/70 checked:border-cassini-primary checked:bg-cassini-primary checked:hover:border-cassini-primary-hover checked:hover:bg-cassini-primary-hover disabled:checked:border-cassini-primary/60 disabled:checked:bg-cassini-primary/60",
        soft: "hover:border-cassini-primary/70 checked:border-cassini-primary checked:bg-cassini-primary/15 checked:hover:bg-cassini-primary/20 disabled:checked:border-cassini-primary/50 disabled:checked:bg-cassini-primary/15",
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
        default: "text-cassini-primary-fg",
        soft: "text-cassini-primary",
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
