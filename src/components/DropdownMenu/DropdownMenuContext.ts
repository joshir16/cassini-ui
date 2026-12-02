import { createContext, useContext, type RefObject } from "react";

export type DropdownContextValues = {
  isOpen: boolean;
  setIsOpen: (next: boolean) => void;

  triggerRef: RefObject<HTMLButtonElement | null>;
};

export const DropdownMenuContext = createContext<DropdownContextValues | null>(
  null,
);

export function useDropdownMenuContext() {
  const context = useContext(DropdownMenuContext);

  if (!context)
    throw new Error(
      "Dropdown sub-components must be rendered inside <DropdownMenu>",
    );

  return context;
}
