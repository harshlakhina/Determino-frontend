import { useEffect } from "react";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import type { HelpfulToastProps } from "../types";

const HelpfulToast = ({ onClose }: HelpfulToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="absolute right-4 top-0 z-50 flex -translate-y-1/2 items-center gap-3 rounded-[16px] border border-primary-100 bg-primary-50 px-4 py-3 shadow-[0_4px_20px_rgba(99,102,241,0.12)]">
      <Icon
        icon={ICONS.like}
        className="shrink-0 text-[22px] text-primary-600"
      />

      <span className="whitespace-nowrap text-[15px] font-medium text-primary-600">
        {STRINGS.connect.postList.helpfulMarked}
      </span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-primary-600 transition-colors hover:bg-primary-100"
      >
        <Icon icon={ICONS.cross} className="text-[16px]" />
      </button>
    </div>
  );
};

export default HelpfulToast;
