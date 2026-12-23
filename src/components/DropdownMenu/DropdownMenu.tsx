import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from "react";
import {
  DropdownMenuContext,
  useDropdownMenuContext,
} from "./DropdownMenuContext";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";
import { createPortal } from "react-dom";
import {
  dropdownContentVariants,
  dropdownItemVariants,
} from "./DropdownMenu.variants";
import type { VariantProps } from "class-variance-authority";

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                ROOT                                      */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type DropdownMenuRootProps = {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function DropdownMenuRoot({
  children,
  open: parentOpen,
  defaultOpen = false,
  onOpenChange,
}: DropdownMenuRootProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const isControlled = parentOpen !== undefined;
  const isOpen = isControlled ? parentOpen : internalOpen;

  function setIsOpen(next: boolean) {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <DropdownMenuContext.Provider value={{ isOpen, setIsOpen, triggerRef }}>
      {children}
    </DropdownMenuContext.Provider>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                Trigger                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type DropdownMenuTriggerProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function DropdownMenuTrigger({
  children,
  asChild = false,
  onClick,
  className,
  ...props
}: DropdownMenuTriggerProps) {
  const { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext();
  const Comp = asChild ? Slot : "button";

  function handlClick(e: MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    setIsOpen(!isOpen);
  }

  return (
    <Comp
      type={!asChild ? "button" : undefined}
      className={cn(className)}
      onClick={handlClick}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      {...props}
      ref={(node) => {
        triggerRef.current = node;
      }}
    >
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                CONTENT                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */

const VIEWPORT_PADDING = 8;

export type DropdownMenuContentProps = ComponentProps<"div"> &
  VariantProps<typeof dropdownContentVariants> & {
    align?: "start" | "center" | "end";
    sideOffset?: number;
  };

function DropdownMenuContent({
  children,
  size,
  align = "start",
  sideOffset = 4,
  className,
  ...props
}: DropdownMenuContentProps) {
  const { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext();
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Get position
  useLayoutEffect(() => {
    if (!isOpen) return;

    function updatePosition() {
      const triggerEl = triggerRef.current;
      const contentEl = contentRef.current;
      if (!triggerEl || !contentEl) return;

      const triggerRect = triggerEl.getBoundingClientRect();
      const contentRect = contentEl.getBoundingClientRect();

      // 1. Horizontal alignment
      let left = triggerRect.left;
      if (align === "center") {
        left = triggerRect.left + triggerRect.width / 2 - contentRect.width / 2;
      } else if (align === "end") {
        left = triggerRect.right - contentRect.width;
      }

      // 2. Clamp inside viewport horizontally
      const maxLeft = window.innerWidth - contentRect.width - VIEWPORT_PADDING;
      left = Math.max(VIEWPORT_PADDING, Math.min(left, maxLeft));

      // 3. Vertical placement (flip above if bottom space runs out)
      const spaceBelow = window.innerHeight - triggerRect.bottom - sideOffset;
      const spaceAbove = triggerRect.top - sideOffset;
      const placeAbove =
        spaceBelow < contentRect.height && spaceAbove > spaceBelow;

      const top = placeAbove
        ? Math.max(
            VIEWPORT_PADDING,
            triggerRect.top - contentRect.height - sideOffset,
          )
        : triggerRect.bottom + sideOffset;

      // 4. Apply directly to DOM before browser paint
      contentEl.style.top = `${top}px`;
      contentEl.style.left = `${left}px`;
    }

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, align, sideOffset, triggerRef]);

  // Outside Click
  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(e: globalThis.MouseEvent) {
      const target = e.target as Node | null;
      if (!target) return;

      const clickedInsideMenu = contentRef.current?.contains(target);
      const clickedTrigger = triggerRef.current?.contains(target);

      if (!clickedInsideMenu && !clickedTrigger) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen, triggerRef]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="menu"
      className={cn(dropdownContentVariants({ size }), className)}
      {...props}
      ref={contentRef}
    >
      {children}
    </div>,
    document.body,
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                 LAYOUT                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type DropdownMenuItemProps = ComponentProps<"button"> & {
  asChild?: boolean;
} & VariantProps<typeof dropdownItemVariants>;

function DropdownMenuItem({
  children,
  asChild,
  variant,
  inset,
  disabled,
  tabIndex,
  className,
  onClick,
  ...props
}: DropdownMenuItemProps) {
  const { setIsOpen } = useDropdownMenuContext();
  const Comp = asChild ? Slot : "button";

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    setIsOpen(false);
  }

  return (
    <Comp
      role="menuitem"
      type={!asChild ? "button" : undefined}
      disabled={!asChild ? disabled : undefined}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "" : undefined}
      tabIndex={disabled ? -1 : tabIndex}
      className={cn(dropdownItemVariants({ variant, inset }), className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Comp>
  );
}
/***************************************************************************** */

export type DropdownMenuLabelProps = ComponentProps<"div">;

function DropdownMenuLabel({
  className,
  children,
  ...props
}: DropdownMenuLabelProps) {
  return (
    <div
      className={cn(
        "px-2.5 py-1.5 text-xs font-semibold text-cassini-muted-fg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/***************************************************************************** */

export type DropdownMenuSeparatorProps = ComponentProps<"div">;

function DropdownMenuSeparator({
  className,
  ...props
}: DropdownMenuSeparatorProps) {
  return (
    <div
      role="separator"
      className={cn("-mx-1 my-1 h-px bg-cassini-border", className)}
      {...props}
    />
  );
}

////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////

DropdownMenuRoot.Trigger = DropdownMenuTrigger;
DropdownMenuRoot.Content = DropdownMenuContent;
DropdownMenuRoot.Item = DropdownMenuItem;
DropdownMenuRoot.Label = DropdownMenuLabel;
DropdownMenuRoot.Separator = DropdownMenuSeparator;

export const DropdownMenu = DropdownMenuRoot;
