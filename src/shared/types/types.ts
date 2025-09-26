import type { FieldErrors, UseFormRegister } from "react-hook-form";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  className?: string;
  children: React.ReactNode;
}

export interface InputProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  name: string;
  errors: FieldErrors;
  required?: boolean;
  className?: string;
  disabled?: boolean;
}

export interface NumberInputProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  name: string;
  errors: FieldErrors;
  required?: boolean;
  className?: string;
  disabled?: boolean;
}

export interface DatePickerProps {
  id: string;
  label: string;
  register: UseFormRegister<any>;
  name: string;
  errors: FieldErrors;
  required?: boolean;
  className?: string;
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface TopBarProps {
  onToggleSidebar: () => void;
}

export interface ActionButtonProps {
  iconSrc: string;
  onClick: () => void;
  altText: string;
  className?: string;
  disabled?: boolean;
}

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
}

export interface TabItem {
  label: string;
  active: boolean;
  onClick: () => void;
}

export interface TabsProps {
  tabs: TabItem[];
  className?: string;
}

export interface DropdownProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  id: string;
}

export interface MultiSelectOption {
  label: string;
  value: string;
}

export interface MultiSelectDropdownProps {
  id: string;
  label?: string;
  options: MultiSelectOption[];
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export interface ToggleButtonProps {
  isActive: boolean;
  onToggle: (newState: boolean) => void;
  activeLabel?: string;
  inactiveLabel?: string;
}

export interface ImageUploadProps {
  index?: number;
  onImageChange: (index?: number, base64?: string) => void;
  initialPreview?: string;
  idPrefix?: string;
}
