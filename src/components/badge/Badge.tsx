import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { badgeVariants } from "./Badge.variants";

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}
