import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { spinnerVariants } from "./Spinner.variants";

export type SpinnerProps = ComponentProps<"span"> &
  VariantProps<typeof spinnerVariants>;

export function Spinner({
  className,
  variant,
  size,
  "aria-label": ariaLabel = "Loading",
  ...props
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={ariaLabel}
      className={cn(spinnerVariants({ variant, size }), className)}
      {...props}
    />
  );
}
