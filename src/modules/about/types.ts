import type { ICONS } from "@/common/constants/icons";
import type { ReactNode } from "react";

export interface AboutSectionProps {
  title?: string;
  description?: string;
  children: ReactNode;
  light?: boolean;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: keyof typeof ICONS;
  fullWidth?: boolean;
}
