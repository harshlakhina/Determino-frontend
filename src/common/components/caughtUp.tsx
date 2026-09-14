import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import type { CaughtUpProps } from "./types";

const CaughtUp = ({
  title,
  description,
  icon = ICONS.check,
  className = "",
}: CaughtUpProps) => {
  return (
    <div
      className={`flex w-full items-center justify-center py-5 ${className}`}
    >
      <div className="flex w-full max-w-[410px] items-center gap-3">
        {/* Left line */}
        <div className="h-px flex-1 bg-gray-200" />

        {/* Icon */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Icon icon={icon} className="h-4 w-4 text-primary-500" />
        </div>

        {/* Content */}
        <div className="shrink-0">
          <p className="text-[13px] font-bold leading-[16px] text-text-secondary">
            {title}
          </p>

          <p className="text-[11px] leading-[15px] text-text-secondary">
            {description}
          </p>
        </div>

        {/* Right line */}
        <div className="h-px flex-1 bg-gray-200" />
      </div>
    </div>
  );
};

export default CaughtUp;
