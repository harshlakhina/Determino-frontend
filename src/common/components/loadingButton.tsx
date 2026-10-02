import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { LoadingButtonProps } from "./types";

const variantClassNames = {
  primary:
    "bg-gradient-to-r from-primary-500 to-primary-600 text-common-white shadow-lg shadow-primary-500/20 hover:from-primary-700 hover:to-primary-600",
  secondary:
    "border border-primary-200 bg-background-card text-primary-700 shadow-sm hover:border-primary-300 hover:bg-primary-50",
};

function LoadingButton({
  children,
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  type = "button",
  disabled = false,
  className = "",
  variant = "primary",
  fullWidth = true,
  onClick,
}: LoadingButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={[
        "group flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors duration-200",
        "disabled:cursor-not-allowed disabled:opacity-70 sm:h-[52px] sm:text-base",
        fullWidth ? "w-full" : "w-auto",
        variantClassNames[variant],
        className,
      ].join(" ")}
    >
      {loading ? (
        <>
          <Icon icon={ICONS.loading} className="h-5 w-5 animate-spin" />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        <>
          {leftIcon}
          <span>{children}</span>
          {rightIcon}
        </>
      )}
    </button>
  );
}

export default LoadingButton;

