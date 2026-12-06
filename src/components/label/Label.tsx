import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { labelVariants } from "./Label.variants";

export type LabelProps = ComponentProps<"label"> &
  VariantProps<typeof labelVariants>;

export function Label({ className, size, ...props }: LabelProps) {
  return (
    <label className={cn(labelVariants({ size }), className)} {...props} />
  );
}
