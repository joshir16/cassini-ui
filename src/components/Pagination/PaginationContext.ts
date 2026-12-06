import { createContext, useContext } from "react";
import type { VariantProps } from "class-variance-authority";
import type { paginationButtonVariants } from "./Pagination.variants";

// Reuse the exact union types ("sm" | "md" | "lg", "ghost" | "outline") from CVA
// so Root and sub-components never drift out of sync with your variants file.
export type PaginationSize = NonNullable<
  VariantProps<typeof paginationButtonVariants>["size"]
>;

export type PaginationVariant = NonNullable<
  VariantProps<typeof paginationButtonVariants>["variant"]
>;

export type PaginationContextValues = {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number; // Always guaranteed to be a number (>= 1) by Root
  totalPages: number; // Always guaranteed to be >= 1 by Root
  totalItems?: number; // Optional so <Pagination totalPages={10} /> works without item count
  size?: PaginationSize;
  variant?: PaginationVariant;
  disabled?: boolean;
};

export const PaginationContext = createContext<PaginationContextValues | null>(
  null,
);

export function usePaginationContext() {
  const context = useContext(PaginationContext);

  if (!context) {
    throw new Error(
      "<Pagination> sub-components must be rendered inside <Pagination>",
    );
  }

  return context;
}
