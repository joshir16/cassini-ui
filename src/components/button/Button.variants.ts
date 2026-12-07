import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-cassini font-medium transition cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cassini-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cassini-bg disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-cassini-primary text-cassini-primary-fg shadow-xs hover:bg-cassini-primary-hover",
        secondary:
          "bg-cassini-muted text-cassini-fg shadow-xs hover:bg-cassini-muted-hover",
        outline:
          "border border-cassini-border bg-cassini-surface text-cassini-surface-fg shadow-xs hover:bg-cassini-muted",
        ghost: "bg-transparent text-cassini-fg hover:bg-cassini-muted",
        danger:
          "bg-cassini-danger text-cassini-danger-fg shadow-xs hover:bg-cassini-danger-hover",
        link: "bg-transparent text-cassini-primary underline-offset-4 hover:text-cassini-primary-hover hover:underline",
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
