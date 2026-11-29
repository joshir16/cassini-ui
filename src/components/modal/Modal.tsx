import { useState, type ComponentProps, type MouseEvent } from "react";
import { createPortal } from "react-dom";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

import { ModalContext, useModalContext } from "./ModalContext";

/* -------------------------------------------------------------------------- */
/*                                  CVA                                   */
/* -------------------------------------------------------------------------- */

const backdropVariants = cva(
  "fixed inset-0 z-50 flex items-center justify-center p-4",
  {
    variants: {
      variant: {
        dim: "bg-black/60",
        blur: "bg-black/50 backdrop-blur-md",
      },
    },
    defaultVariants: {
      variant: "dim",
    },
  },
);

const modalVariants = cva(
  "relative flex max-h-[90dvh] w-full flex-col rounded-lg border border-grid-border bg-grid-surface text-grid-fg shadow-xl focus:outline-none",
  {
    variants: {
      size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-2xl",
        full: "h-[90dvh] max-w-[95vw]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

/* -------------------------------------------------------------------------- */
/*                                  ROOT                                   */
/* -------------------------------------------------------------------------- */

function ModalRoot({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </ModalContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  BUTTONS                                   */
/* -------------------------------------------------------------------------- */

export type ModalTriggerProps = ComponentProps<"button">;
function ModalTrigger({
  children,
  className,
  onClick,
  ...props
}: ModalTriggerProps) {
  const { setIsOpen } = useModalContext();

  return (
    <button
      type="button"
      className={cn("cursor-pointer", className)}
      onClick={(e) => {
        onClick?.(e);
        setIsOpen(true);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export type ModalCloseProps = ComponentProps<"button">;
function ModalClose({
  children,
  className,
  onClick,
  ...props
}: ModalCloseProps) {
  const { setIsOpen } = useModalContext();

  return (
    <button
      type="button"
      className={cn("cursor-pointer", className)}
      onClick={(e) => {
        onClick?.(e);
        setIsOpen(false);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  CONTENT                                   */
/* -------------------------------------------------------------------------- */

export type ModalContentProps = ComponentProps<"div"> &
  VariantProps<typeof backdropVariants> &
  VariantProps<typeof modalVariants>;

function ModalContent({
  children,
  className,
  variant,
  size,
  ...props
}: ModalContentProps) {
  const { isOpen, setIsOpen } = useModalContext();

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  function handleBackdropMouseDown(e: MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  }

  return createPortal(
    <div
      onMouseDown={handleBackdropMouseDown}
      className={backdropVariants({ variant })}
    >
      <div className={cn(modalVariants({ size }), className)} {...props}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/* -------------------------------------------------------------------------- */
/*                                   LAYOUT                                   */
/* -------------------------------------------------------------------------- */

export type ModalHeaderProps = ComponentProps<"div">;

function ModalHeader({ children, className, ...props }: ModalHeaderProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-between gap-4 border-b border-grid-border px-6 py-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type ModalBodyProps = ComponentProps<"div">;

function ModalBody({ children, className, ...props }: ModalBodyProps) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto px-6 py-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export type ModalFooterProps = ComponentProps<"div">;

function ModalFooter({ children, className, ...props }: ModalFooterProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-end gap-2 border-t border-grid-border px-6 py-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

ModalRoot.Trigger = ModalTrigger;
ModalRoot.Close = ModalClose;
ModalRoot.Content = ModalContent;
ModalRoot.Header = ModalHeader;
ModalRoot.Body = ModalBody;
ModalRoot.Footer = ModalFooter;

export const Modal = ModalRoot;
