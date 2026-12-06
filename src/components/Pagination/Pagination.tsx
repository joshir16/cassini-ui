import {
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";
import {
  PaginationContext,
  usePaginationContext,
  type PaginationSize,
  type PaginationVariant,
} from "./PaginationContext";
import {
  paginationButtonVariants,
  paginationContentVariants,
  paginationControlsVariants,
  paginationTextVariants,
} from "./Pagination.variants";
import { ChevronLeftIcon, ChevronRightIcon } from "./utlis";

const DEFAULT_PAGE_SIZE = 10;

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                ROOT                                      */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type PaginationRootProps = {
  children: ReactNode;
  page?: number; // Controlled mode: parent owns the page (e.g., from URL searchParams)
  defaultPage?: number; // Uncontrolled mode: starting page when parent doesn't pass `page`
  onPageChange?: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  totalPages?: number; // Optional override if an API only returns page count without totalItems
  size?: PaginationSize;
  variant?: PaginationVariant;
  disabled?: boolean; // Disables all pagination controls (e.g., while React Query is fetching)
  hideOnSinglePage?: boolean;
};

function PaginationRoot({
  children,
  page: controlledPage,
  defaultPage = 1,
  onPageChange,
  totalPages: totalPagesProp,
  pageSize = DEFAULT_PAGE_SIZE,
  totalItems,
  size,
  variant,
  disabled = false,
  hideOnSinglePage = false,
}: PaginationRootProps) {
  // Only used when the component is uncontrolled (`page` prop is not passed)
  const [internalPage, setInternalPage] = useState(defaultPage);

  // 1. CALCULATE TOTAL PAGES
  // Guard against pageSize <= 0 so `totalItems / safePageSize` never produces Infinity or NaN.
  const safePageSize = Math.max(1, pageSize);

  // Priority: explicit `totalPages` prop -> derived from `totalItems` -> fallback to 1.
  // Math.ceil rounds up so leftover items still get a page (e.g., 42 / 10 = 4.2 -> 5 pages).
  const derivedTotalPages =
    totalPagesProp ??
    (totalItems !== undefined ? Math.ceil(totalItems / safePageSize) : 1);

  // Guarantee at least 1 page even when totalItems === 0 (avoids "Page 1 of 0").
  const totalPages = Math.max(1, derivedTotalPages);

  // 2. RESOLVE & CLAMP CURRENT PAGE (CONTROLLED VS UNCONTROLLED)
  // If parent passed `page`, trust it as the source of truth; otherwise use internal state.
  const isControlled = controlledPage !== undefined; // !(controlledPage === undefined)
  const rawPage = isControlled ? controlledPage : internalPage;

  // Clamp `rawPage` inside [1, totalPages] reading inside-out:
  // - Math.max(1, rawPage) enforces the floor (prevents 0 or negative numbers)
  // - Math.min(..., totalPages) enforces the ceiling (prevents ?page=99 when only 5 pages exist)
  const currentPage = Math.min(Math.max(1, rawPage), totalPages);

  // 3. SINGLE UPDATE ENTRY POINT FOR ALL SUB-COMPONENTS
  function setCurrentPage(next: number) {
    const clamped = Math.min(Math.max(1, next), totalPages);

    // Bail out if we're already on that page (prevents redundant state updates or parent refetches)
    if (clamped === currentPage) return;

    // Only mutate local state in uncontrolled mode; in controlled mode, parent updates `page`
    if (!isControlled) setInternalPage(clamped);

    // Always notify the parent so it can sync URL params or fetch the next slice of data
    onPageChange?.(clamped);
  }

  // Optional convenience for table footers when all results fit on a single page
  if (hideOnSinglePage && totalPages <= 1) return null;

  return (
    <PaginationContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        totalPages,
        totalItems,
        pageSize: safePageSize,
        size,
        variant,
        disabled,
      }}
    >
      {children}
    </PaginationContext.Provider>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                               LAYOUT                                     */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type PaginationContentProps = ComponentProps<"nav"> &
  VariantProps<typeof paginationContentVariants>;

function PaginationContent({
  justify,
  gap,
  className,
  ...props
}: PaginationContentProps) {
  return (
    <nav
      aria-label="Pagination"
      className={cn(paginationContentVariants({ justify, gap }), className)}
      {...props}
    />
  );
}

export type PaginationControlsProps = ComponentProps<"div"> &
  VariantProps<typeof paginationControlsVariants>;

function PaginationControls({
  gap,
  className,
  ...props
}: PaginationControlsProps) {
  return (
    <div
      className={cn(paginationControlsVariants({ gap }), className)}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                              NAV BUTTONS                                 */
/* ------------------------------------------------------------------------------------------------------------------------ */

// Omit `active` and `hasLabel` because nav buttons derive both automatically
export type PaginationPreviousProps = ComponentProps<"button"> &
  Omit<VariantProps<typeof paginationButtonVariants>, "active" | "hasLabel"> & {
    asChild?: boolean;
  };

function PaginationPrevious({
  children,
  asChild = false,
  variant,
  size,
  className,
  onClick,
  disabled,
  ...props
}: PaginationPreviousProps) {
  const {
    currentPage,
    setCurrentPage,
    variant: ctxVariant,
    size: ctxSize,
    disabled: ctxDisabled,
  } = usePaginationContext();

  const Comp = asChild ? Slot : "button";

  // Disabled if: button prop is disabled, entire Pagination is disabled, or we're on page 1
  const isDisabled = Boolean(disabled || ctxDisabled || currentPage <= 1);
  const hasLabel = Boolean(children);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    // Native <button disabled> blocks clicks automatically, but <a asChild> does not—
    // so this guard stops disabled links from navigating or firing onClick.
    if (isDisabled) {
      e.preventDefault();
      return;
    }

    onClick?.(e);
    setCurrentPage(currentPage - 1);
  }

  return (
    <Comp
      type={!asChild ? "button" : undefined}
      disabled={!asChild ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      aria-label={hasLabel ? undefined : "Go to previous page"}
      className={cn(
        paginationButtonVariants({
          variant: variant ?? ctxVariant,
          size: size ?? ctxSize,
          active: false,
          hasLabel,
        }),
        hasLabel && "pl-2",
        className,
      )}
      {...props}
      onClick={handleClick}
    >
      {asChild ? (
        children
      ) : (
        <>
          <ChevronLeftIcon />
          {children && <span>{children}</span>}
        </>
      )}
    </Comp>
  );
}

export type PaginationNextProps = ComponentProps<"button"> &
  Omit<VariantProps<typeof paginationButtonVariants>, "active" | "hasLabel"> & {
    asChild?: boolean;
  };

function PaginationNext({
  children,
  asChild = false,
  variant,
  size,
  className,
  onClick,
  disabled,
  ...props
}: PaginationNextProps) {
  const {
    currentPage,
    setCurrentPage,
    totalPages,
    variant: ctxVariant,
    size: ctxSize,
    disabled: ctxDisabled,
  } = usePaginationContext();

  const Comp = asChild ? Slot : "button";

  // Disabled if: button prop is disabled, entire Pagination is disabled, or we're on the last page
  const isDisabled = Boolean(
    disabled || ctxDisabled || currentPage >= totalPages,
  );
  const hasLabel = Boolean(children);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      e.preventDefault();
      return;
    }

    onClick?.(e);
    setCurrentPage(currentPage + 1);
  }

  return (
    <Comp
      type={!asChild ? "button" : undefined}
      disabled={!asChild ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      aria-label={hasLabel ? undefined : "Go to next page"}
      className={cn(
        paginationButtonVariants({
          variant: variant ?? ctxVariant,
          size: size ?? ctxSize,
          active: false,
          hasLabel,
        }),
        hasLabel && "pr-2",
        className,
      )}
      {...props}
      onClick={handleClick}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children && <span>{children}</span>}
          <ChevronRightIcon />
        </>
      )}
    </Comp>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                              INFO / CURRENT                              */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type PaginationInfoProps = ComponentProps<"p"> &
  VariantProps<typeof paginationTextVariants>;

function PaginationInfo({
  children,
  size,
  padded,
  className,
  ...props
}: PaginationInfoProps) {
  const {
    currentPage,
    pageSize,
    totalItems,
    size: ctxSize,
  } = usePaginationContext();

  const hasItems = totalItems !== undefined && totalItems > 0;
  const startItem = hasItems ? (currentPage - 1) * pageSize + 1 : 0;
  const endItem = hasItems ? Math.min(currentPage * pageSize, totalItems) : 0;

  return (
    <p
      className={cn(
        paginationTextVariants({ size: size ?? ctxSize, padded }),
        className,
      )}
      {...props}
    >
      {children ??
        (totalItems === undefined ? null : !hasItems ? (
          "No results"
        ) : (
          <>
            Showing <strong>{startItem}</strong> to <strong>{endItem}</strong>{" "}
            of <strong>{totalItems}</strong>
          </>
        ))}
    </p>
  );
}

export type PaginationCurrentProps = ComponentProps<"p"> &
  VariantProps<typeof paginationTextVariants>;

function PaginationCurrent({
  children,
  size,
  padded,
  className,
  ...props
}: PaginationCurrentProps) {
  const { currentPage, totalPages, size: ctxSize } = usePaginationContext();

  return (
    <p
      className={cn(
        paginationTextVariants({ size: size ?? ctxSize, padded }),
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          Page <strong>{currentPage}</strong> / <strong>{totalPages}</strong>
        </>
      )}
    </p>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                              EXPORT                                      */
/* ------------------------------------------------------------------------------------------------------------------------ */

PaginationRoot.Content = PaginationContent;
PaginationRoot.Controls = PaginationControls;
PaginationRoot.Previous = PaginationPrevious;
PaginationRoot.Next = PaginationNext;
PaginationRoot.Info = PaginationInfo;
PaginationRoot.Current = PaginationCurrent;

export const Pagination = PaginationRoot;
