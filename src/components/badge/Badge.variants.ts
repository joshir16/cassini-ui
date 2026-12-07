import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1 rounded-full border font-medium leading-tight whitespace-nowrap transition-colors [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "border-grid-border bg-grid-muted/60 text-grid-fg",
        primary: "border-grid-primary/25 bg-grid-primary/10 text-grid-primary",
        success: "border-grid-success/25 bg-grid-success/10 text-grid-success",
        warning: "border-grid-warning/25 bg-grid-warning/10 text-grid-warning",
        danger: "border-grid-danger/25 bg-grid-danger/10 text-grid-danger-text",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px] [&_svg]:size-3",
        md: "px-2.5 py-0.5 text-xs [&_svg]:size-3.5",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);
