// 1. Export the CSS so the consumer's bundler can extract it
import "./index.css";

// 2. Export our utility for consumers who want to use it
export { cn } from "./utils/cn";

// 3. We will export here next!
export { Button, type ButtonProps } from "@/components/button/Button";

export { Input, type InputProps } from "@/components/input/Input";
export { Textarea, type TextareaProps } from "@/components/textarea/Textarea";
export { Checkbox, type CheckboxProps } from "@/components/checkbox/Checkbox";
export { Label, type LabelProps } from "@/components/label/Label";
export {
  FileInput,
  type FileInputProps,
} from "@/components/fileInput/FileInput";

export { Badge, type BadgeProps } from "@/components/badge/Badge";
export { Spinner, type SpinnerProps } from "@/components/spinner/Spinner";

export {
  Modal,
  type ModalRootProps,
  type ModalTriggerProps,
  type ModalCloseProps,
  type ModalContentProps,
  type ModalConsumerProps,
} from "./components/modal/Modal";

export {
  Table,
  type TableProps,
  type TableHeaderProps,
  type TableBodyProps,
  type TableRowProps,
  type TableHeadProps,
  type TableCellProps,
  type TableFooterProps,
} from "./components/table/Table";

export {
  DropdownMenu,
  type DropdownMenuRootProps,
  type DropdownMenuTriggerProps,
  type DropdownMenuContentProps,
  type DropdownMenuItemProps,
  type DropdownMenuLabelProps,
  type DropdownMenuSeparatorProps,
} from "./components/DropdownMenu/DropdownMenu";

export {
  Select,
  type SelectRootProps,
  type SelectRootProps as SelectProps,
  type SelectTriggerProps,
  type SelectValueProps,
  type SelectContentProps,
  type SelectItemProps,
  type SelectGroupProps,
  type SelectLabelProps,
  type SelectSeparatorProps,
} from "./components/Select/Select";

export {
  Pagination,
  type PaginationRootProps,
  type PaginationRootProps as PaginationProps,
  type PaginationContentProps,
  type PaginationControlsProps,
  type PaginationPreviousProps,
  type PaginationNextProps,
  type PaginationInfoProps,
  type PaginationCurrentProps,
} from "./components/Pagination/Pagination";
