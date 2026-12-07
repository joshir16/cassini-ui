import { cva } from "class-variance-authority";

export const fileInputVariants = cva(
  "w-full cursor-pointer rounded-grid text-grid-muted-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grid-ring focus-visible:ring-offset-2 focus-visible:ring-offset-grid-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:file:cursor-not-allowed aria-invalid:text-grid-danger-text aria-invalid:focus-visible:ring-grid-danger file:mr-3 file:cursor-pointer file:rounded-grid file:font-medium file:transition-colors",
  {
    variants: {
      variant: {
        primary:
          "file:border-0 file:bg-grid-primary file:text-grid-primary-fg file:shadow-xs hover:file:bg-grid-primary-hover",
        outline:
          "file:border file:border-grid-border file:bg-grid-surface file:text-grid-surface-fg file:shadow-xs hover:file:bg-grid-muted",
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
