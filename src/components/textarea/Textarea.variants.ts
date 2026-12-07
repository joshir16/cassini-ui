import { cva } from "class-variance-authority";

export const textareaVariants = cva(
  "w-full resize-y rounded-cassini border bg-cassini-surface text-cassini-fg shadow-xs transition placeholder:text-cassini-muted-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-cassini-danger aria-invalid:focus-visible:ring-cassini-danger",
  {
    variants: {
      variant: {
        default: "border-cassini-border",
      },
      size: {
        sm: "min-h-16 px-2.5 py-1.5 text-xs",
        md: "min-h-20 px-3 py-2 text-sm",
        lg: "min-h-24 px-3.5 py-2.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
