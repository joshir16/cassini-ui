import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { textareaVariants } from "./Textarea.variants";

export type TextareaProps = ComponentProps<"textarea"> &
  VariantProps<typeof textareaVariants>;

export function Textarea({
  className,
  variant,
  size,
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={cn(textareaVariants({ variant, size }), className)}
      {...props}
    />
  );
}
