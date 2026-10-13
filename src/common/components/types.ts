import type { ReactNode } from "react";

type DrawerPosition = "left" | "right";
type LoadingButtonVariant = "primary" | "secondary";

export interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  position?: DrawerPosition;
  widthClassName?: string;
}

export type PasswordToggleButtonProps = {
  visible: boolean;
  onToggle: () => void;
};

export type LoadingButtonProps = {
  children: ReactNode;
  loading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  variant?: LoadingButtonVariant;
  fullWidth?: boolean;
  onClick?: () => void;
};

export type ModalProps = {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  confirmLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  cls?: string;
};

export interface CaughtUpProps {
  title: string;
  description: string;
  icon?: string;
  className?: string;
}
