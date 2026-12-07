import { cva } from "class-variance-authority";

export const labelVariants = cva(
  "inline-flex items-center gap-2 font-medium leading-none text-cassini-fg select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 has-disabled:cursor-not-allowed has-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
