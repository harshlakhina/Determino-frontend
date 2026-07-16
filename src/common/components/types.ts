import type { ReactNode } from "react";

type DrawerPosition = "left" | "right";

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
