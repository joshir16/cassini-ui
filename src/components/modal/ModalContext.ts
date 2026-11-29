import { createContext, useContext } from "react";

type ModalContextValue = {
  isOpen: boolean;
  setIsOpen: (next: boolean) => void;
  titleId: string;
  descriptionId: string;
};

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal sub-components must be rendered inside <Modal>.");
  }
  return context;
}
