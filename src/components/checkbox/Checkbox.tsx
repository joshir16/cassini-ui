import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { checkboxVariants, checkmarkVariants } from "./Checkbox.variant";

export type CheckboxProps = Omit<ComponentProps<"input">, "size" | "type"> &
  VariantProps<typeof checkboxVariants>;

export function Checkbox({
  className,
  variant,
  size,
  ...props
}: CheckboxProps) {
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <input
        type="checkbox"
        className={cn(checkboxVariants({ variant, size }), className)}
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className={checkmarkVariants({ variant, size })}
      >
        <path
          d="M3.5 8.5L6.5 11.5L12.5 4.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
