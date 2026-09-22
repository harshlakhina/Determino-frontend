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
