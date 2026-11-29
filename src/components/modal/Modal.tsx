import {
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

import { ModalContext, useModalContext } from "./ModalContext";
import { Slot } from "@radix-ui/react-slot";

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
        xl: "max-w-4xl",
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

export type ModalRootProps = {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
};

function ModalRoot({
  children,
  open: parentOpen,
  defaultOpen = false,
  onOpenChange: notifyParent,
}: ModalRootProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const titleId = useId();
  const descriptionId = useId();

  const isControlled = parentOpen !== undefined;
  const activeOpen = isControlled ? parentOpen : ownOpen;

  function requestOpenChange(nextOpen: boolean) {
    if (!isControlled) {
      setOwnOpen(nextOpen);
    }
    notifyParent?.(nextOpen);
  }

  return (
    <ModalContext.Provider
      value={{
        isOpen: activeOpen,
        setIsOpen: requestOpenChange,
        titleId,
        descriptionId,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}
/* -------------------------------------------------------------------------- */
/*                                  BUTTONS                                   */
/* -------------------------------------------------------------------------- */

export type ModalTriggerProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function ModalTrigger({
  children,
  className,
  onClick,
  asChild = false,
  ...props
}: ModalTriggerProps) {
  const { isOpen, setIsOpen } = useModalContext();
  const Comp = asChild ? Slot : "button";

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    setIsOpen(true);
  }

  return (
    <Comp
      type={asChild ? undefined : "button"}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      className={cn(!asChild && "cursor-pointer", className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Comp>
  );
}

export type ModalCloseProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function ModalClose({
  children,
  className,
  onClick,
  asChild = false,
  ...props
}: ModalCloseProps) {
  const { setIsOpen } = useModalContext();
  const Comp = asChild ? Slot : "button";

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    setIsOpen(false);
  }

  return (
    <Comp
      type={asChild ? undefined : "button"}
      className={cn(!asChild && "cursor-pointer", className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Comp>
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
  const { isOpen, setIsOpen, titleId, descriptionId } = useModalContext();

  // 1. Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  // 2. Lock background page scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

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
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={cn(modalVariants({ size }), className)}
        {...props}
      >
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

export type ModalTitleProps = ComponentProps<"h2">;

function ModalTitle({ children, className, ...props }: ModalTitleProps) {
  const { titleId } = useModalContext();

  return (
    <h2
      id={titleId}
      className={cn("text-lg font-semibold text-grid-fg", className)}
      {...props}
    >
      {children}
    </h2>
  );
}

export type ModalDescriptionProps = ComponentProps<"p">;

function ModalDescription({
  children,
  className,
  ...props
}: ModalDescriptionProps) {
  const { descriptionId } = useModalContext();

  return (
    <p
      id={descriptionId}
      className={cn("text-sm text-grid-muted-fg", className)}
      {...props}
    >
      {children}
    </p>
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

/* -------------------------------------------------------------------------- */
/*    Modal Consumer, to be used with render prop pattern                     */
/*    when uncontrolled modal needs to be closed by outer element             */
/* -------------------------------------------------------------------------- */

export type ModalConsumerProps = {
  children: (controls: {
    isOpen: boolean;
    close: () => void;
  }) => React.ReactNode;
};

function ModalConsumer({ children }: ModalConsumerProps) {
  const { isOpen, setIsOpen } = useModalContext();
  return <>{children({ isOpen, close: () => setIsOpen(false) })}</>;
}

ModalRoot.Trigger = ModalTrigger;
ModalRoot.Close = ModalClose;
ModalRoot.Content = ModalContent;
ModalRoot.Header = ModalHeader;
ModalRoot.Title = ModalTitle;
ModalRoot.Description = ModalDescription;
ModalRoot.Body = ModalBody;
ModalRoot.Footer = ModalFooter;
ModalRoot.Consumer = ModalConsumer;

export const Modal = ModalRoot;
