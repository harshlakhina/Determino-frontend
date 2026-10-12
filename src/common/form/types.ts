import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";

export type RHFCheckboxProps = {
  name: string;
  label: React.ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type">;

export type RHFTextFieldProps = {
  name: string;
  label?: string;
  multiline?: boolean;
  leftIcon?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

export type RHFDropdownOption = {
  label: string;
  value: string;
};

export type RHFDropdownProps = {
  name: string;
  options: RHFDropdownOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  onOpen?: () => void;
  loading: boolean;
  fullWidth?: boolean;
};

export type RHFSortDropdownOption = {
  label: string;
  value: string;
};

export type RHFSortDropdownProps = {
  name: string;
  options: RHFSortDropdownOption[];
  placeholder?: string;
  className?: string;
};
