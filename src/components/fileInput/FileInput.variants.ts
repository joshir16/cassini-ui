import { cva } from "class-variance-authority";

export const fileInputVariants = cva(
  "w-full cursor-pointer rounded-cassini text-cassini-muted-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:file:cursor-not-allowed aria-invalid:text-cassini-danger-text aria-invalid:focus-visible:ring-cassini-danger file:mr-3 file:cursor-pointer file:rounded-cassini file:font-medium file:transition-colors",
  {
    variants: {
      variant: {
        primary:
          "file:border-0 file:bg-cassini-primary file:text-cassini-primary-fg file:shadow-xs hover:file:bg-cassini-primary-hover",
        outline:
          "file:border file:border-cassini-border file:bg-cassini-surface file:text-cassini-surface-fg file:shadow-xs hover:file:bg-cassini-muted",
      },
      size: {
        sm: "text-xs file:h-8 file:px-3",
        md: "text-sm file:h-9 file:px-3.5",
        lg: "text-base file:h-10 file:px-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
