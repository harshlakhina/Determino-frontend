import { Icon } from "@iconify/react";
import type { PasswordToggleButtonProps } from "./types";
import { ICONS } from "../constants/icons";
import { STRINGS } from "../constants/string";

export default function PasswordToggleButton({
  visible,
  onToggle,
}: PasswordToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        visible
          ? STRINGS.auth.passwordToggle.hide
          : STRINGS.auth.passwordToggle.show
      }
      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary transition hover:text-text-primary"
    >
      <Icon icon={visible ? ICONS.eyeOff : ICONS.eyeOpen} className="h-5 w-5" />
    </button>
  );
}
