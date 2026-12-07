import {
  createContext,
  useContext,
  type ReactNode,
  type RefObject,
} from "react";

export type SelectContextValues = {
  isOpen: boolean;
  setIsOpen: (next: boolean) => void;
  value: string;
  setValue: (next: string) => void;
  selectedLabel?: ReactNode;
  triggerRef: RefObject<HTMLElement | null>;
  disabled?: boolean;
};
export const SelectContext = createContext<SelectContextValues | null>(null);

export function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error("Select sub-components must be rendered inside <Select>");
  }

  return context;
}
