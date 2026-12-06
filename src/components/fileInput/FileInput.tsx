import type { ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { fileInputVariants } from "./FileInput.variants";

export type FileInputProps = Omit<ComponentProps<"input">, "size" | "type"> &
  VariantProps<typeof fileInputVariants>;

export function FileInput({
  className,
  variant,
  size,
  ...props
}: FileInputProps) {
  return (
    <input
      type="file"
      className={cn(fileInputVariants({ variant, size }), className)}
      {...props}
    />
  );
}
