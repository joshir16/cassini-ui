import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1 rounded-full border font-medium leading-tight whitespace-nowrap transition-colors [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "border-cassini-border bg-cassini-muted/60 text-cassini-fg",
        primary:
          "border-cassini-primary/25 bg-cassini-primary/10 text-cassini-primary",
        success:
          "border-cassini-success/25 bg-cassini-success/10 text-cassini-success",
        warning:
          "border-cassini-warning/25 bg-cassini-warning/10 text-cassini-warning",
        danger:
          "border-cassini-danger/25 bg-cassini-danger/10 text-cassini-danger-text",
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
