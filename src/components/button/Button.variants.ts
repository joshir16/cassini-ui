import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-grid font-medium transition cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grid-ring focus-visible:ring-offset-2 focus-visible:ring-offset-grid-bg disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-grid-primary text-grid-primary-fg shadow-xs hover:bg-grid-primary-hover",
        secondary:
          "bg-grid-muted text-grid-fg shadow-xs hover:bg-grid-muted-hover",
        outline:
          "border border-grid-border bg-grid-surface text-grid-surface-fg shadow-xs hover:bg-grid-muted",
        ghost: "bg-transparent text-grid-fg hover:bg-grid-muted",
        danger:
          "bg-grid-danger text-grid-danger-fg shadow-xs hover:bg-grid-danger-hover",
        link: "bg-transparent text-grid-primary underline-offset-4 hover:text-grid-primary-hover hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-9 px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 px-6 text-base [&_svg:not([class*='size-'])]:size-4",

        "icon-sm": "size-8 p-0 [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-9 p-0 [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-10 p-0 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
