import { cva } from "class-variance-authority";

export const backdropVariants = cva(
  "fixed inset-0 z-50 flex items-center justify-center p-4",
  {
    variants: {
      variant: {
        dim: "bg-black/60",
        blur: "bg-black/50 backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "dim",
    },
  },
);

export const modalVariants = cva(
  "relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-cassini border border-cassini-border bg-cassini-surface text-cassini-surface-fg shadow-xl focus:outline-none",
  {
    variants: {
      size: {
        sm: "max-w-sm",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
        full: "h-[90dvh] max-w-[95vw]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
