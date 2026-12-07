import {
  Children,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { SelectContext, useSelectContext } from "./SelectContext";
import type { VariantProps } from "class-variance-authority";
import {
  selectTriggerVariants,
  selectChevronVariants,
  selectValueVariants,
  selectContentVariants,
  selectItemVariants,
  selectItemContentVariants,
  selectCheckmarkVariants,
  selectLabelVariants,
  selectSeparatorVariants,
} from "./Select.variants";

import { cn } from "@/utils/cn";
import { Slot } from "@radix-ui/react-slot";
import { createPortal } from "react-dom";

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                ROOT                                      */
/* ------------------------------------------------------------------------------------------------------------------------ */

function collectItemLabels(
  children: ReactNode,
  map: Map<string, ReactNode> = new Map(),
): Map<string, ReactNode> {
  Children.forEach(children, (child) => {
    if (!isValidElement<{ value?: string; children?: ReactNode }>(child))
      return;

    if (child.type === SelectItem && typeof child.props.value === "string") {
      map.set(child.props.value, child.props.children);
    } else if (child.props.children) {
      collectItemLabels(child.props.children, map);
    }
  });

  return map;
}

export type SelectRootProps = {
  children: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

function SelectRoot({
  children,
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  disabled = false,
}: SelectRootProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const triggerRef = useRef<HTMLElement | null>(null);

  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  function setValue(next: string) {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  }

  const labelMap = useMemo(() => collectItemLabels(children), [children]);
  const selectedLabel = value ? labelMap.get(value) : undefined;

  return (
    <SelectContext.Provider
      value={{
        isOpen,
        setIsOpen,
        value,
        setValue,
        selectedLabel,
        triggerRef,
        disabled,
      }}
    >
      {children}
    </SelectContext.Provider>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                Trigger                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type SelectTriggerProps = ComponentProps<"button"> &
  VariantProps<typeof selectTriggerVariants> & {
    asChild?: boolean;
  };

function SelectTrigger({
  children,
  className,
  asChild,
  variant,
  size,
  onClick,
  disabled,
  ...props
}: SelectTriggerProps) {
  const {
    isOpen,
    setIsOpen,
    triggerRef,
    disabled: ctxDisabled,
  } = useSelectContext();
  const isDisabled = Boolean(disabled || ctxDisabled);

  const Comp = asChild ? Slot : "button";

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    setIsOpen(!isOpen);
  }

  return (
    <Comp
      type={!asChild ? "button" : undefined}
      disabled={!asChild ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      className={cn(selectTriggerVariants({ variant, size }), className)}
      {...props}
      onClick={handleClick}
      ref={(node: HTMLElement | null) => {
        triggerRef.current = node;
      }}
    >
      {asChild ? (
        children
      ) : (
        <>
          <span className="flex min-w-0 flex-1 items-center gap-2">
            {children}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={selectChevronVariants({ open: isOpen, size })}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </>
      )}
    </Comp>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------- */
/*                                                                                  VALUE                                    */
/* ------------------------------------------------------------------------------------------------------------------------- */

export type SelectValueProps = ComponentProps<"span"> & {
  placeholder?: string;
};

function SelectValue({
  children,
  placeholder = "Select an option...",
  className,
  ...props
}: SelectValueProps) {
  const { selectedLabel } = useSelectContext();
  const hasSelection = selectedLabel !== undefined;
  const isPlaceholder = !children && !hasSelection;
  const content = children ?? (hasSelection ? selectedLabel : placeholder);

  return (
    <span
      className={cn(selectValueVariants({ isPlaceholder }), className)}
      {...props}
    >
      {typeof content === "string" ? (
        <span className="truncate">{content}</span>
      ) : (
        content
      )}
    </span>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                CONTENT                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */
const VIEWPORT_PADDING = 8;

export type SelectContentProps = ComponentProps<"div"> &
  VariantProps<typeof selectContentVariants> & {
    sideOffset?: number;
  };

function SelectContent({
  children,
  className,
  sideOffset = 4,
  ...props
}: SelectContentProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { isOpen, setIsOpen, triggerRef } = useSelectContext();

  // track location
  useLayoutEffect(() => {
    if (!isOpen) return;

    function updatePosition() {
      const triggerEl = triggerRef.current;
      const contentEl = contentRef.current;
      if (!triggerEl || !contentEl) return;

      const triggerRect = triggerEl.getBoundingClientRect();

      // Match trigger width before reading contentRect
      contentEl.style.minWidth = `${triggerRect.width}px`;

      const contentRect = contentEl.getBoundingClientRect();

      let left = triggerRect.left;
      const maxLeft = window.innerWidth - contentRect.width - VIEWPORT_PADDING;
      left = Math.max(VIEWPORT_PADDING, Math.min(left, maxLeft));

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
  }, [isOpen, sideOffset, triggerRef]);

  // outside click or escape key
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
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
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
      role="listbox"
      className={cn(selectContentVariants(), className)}
      {...props}
      ref={contentRef}
    >
      {children}
    </div>,
    document.body,
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                 Item                                     */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type SelectItemProps = Omit<ComponentProps<"button">, "value"> &
  Omit<VariantProps<typeof selectItemVariants>, "selected"> &
  VariantProps<typeof selectItemContentVariants> & {
    value: string;
    showCheck?: boolean;
    asChild?: boolean;
  };

function SelectItem({
  children,
  value,
  className,
  size,
  inset,
  align,
  gap,
  showCheck = true,
  asChild = false,
  disabled,
  onClick,
  ...props
}: SelectItemProps) {
  const { value: selectedValue, setValue, setIsOpen } = useSelectContext();
  const isSelected = selectedValue === value;
  const isDisabled = Boolean(disabled || props["aria-disabled"]);
  const Comp = asChild ? Slot : "button";

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    setValue(value);
    setIsOpen(false);
  }

  return (
    <Comp
      type={!asChild ? "button" : undefined}
      disabled={!asChild ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      role="option"
      aria-selected={isSelected}
      className={cn(
        selectItemVariants({ selected: isSelected, size, inset }),
        className,
      )}
      {...props}
      onClick={handleClick}
    >
      {asChild ? (
        children
      ) : (
        <>
          <span className={selectItemContentVariants({ align, gap })}>
            {children}
          </span>
          {showCheck && (
            <span
              aria-hidden="true"
              className={selectCheckmarkVariants({ visible: isSelected })}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
          )}
        </>
      )}
    </Comp>
  );
}

/* ------------------------------------------------------------------------------------------------------------------------ */
/*                                                                                 LAYOUT                                   */
/* ------------------------------------------------------------------------------------------------------------------------ */

export type SelectGroupProps = ComponentProps<"div">;

function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <div role="group" data-grouped="" className={className} {...props} />;
}

export type SelectLabelProps = ComponentProps<"div"> &
  VariantProps<typeof selectLabelVariants>;

function SelectLabel({ inset, className, ...props }: SelectLabelProps) {
  return (
    <div className={cn(selectLabelVariants({ inset }), className)} {...props} />
  );
}

export type SelectSeparatorProps = ComponentProps<"div">;

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn(selectSeparatorVariants(), className)}
      {...props}
    />
  );
}

////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////

SelectRoot.Trigger = SelectTrigger;
SelectRoot.Value = SelectValue;
SelectRoot.Content = SelectContent;
SelectRoot.Item = SelectItem;
SelectRoot.Group = SelectGroup;
SelectRoot.Label = SelectLabel;
SelectRoot.Separator = SelectSeparator;

export const Select = SelectRoot;
