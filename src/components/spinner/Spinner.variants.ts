import { cva } from "class-variance-authority";

export const spinnerVariants = cva(
  "spinner-ring inline-block shrink-0 rounded-full animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]",
  {
    variants: {
      variant: {
        primary: "text-cassini-primary",
        current: "text-current",
        muted: "text-cassini-muted-fg",
      },
      size: {
        sm: "size-4 [--spinner-thickness:2px]", // 16px — inside buttons & inputs (matches icon size)
        md: "size-6 [--spinner-thickness:3px]", // 24px — default, inline & compact sections
        lg: "size-10 [--spinner-thickness:4px]", // 40px — cards, tables, modals
        xl: "size-16 [--spinner-thickness:6px]", // 64px — full-page loading
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
