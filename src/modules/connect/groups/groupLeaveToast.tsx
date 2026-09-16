import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import type { GroupLeaveToastProps } from "../types";


function GroupLeaveToast({ groupName }: GroupLeaveToastProps) {
  return (
    <div className="fixed bottom-6 left-1/2 z-[99999] flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#15151c] px-6 py-3 shadow-2xl">
      <Icon
        icon={ICONS.checkCircle}
        className="h-4 w-4 shrink-0 text-[#32d583]"
      />

      <span className="whitespace-nowrap text-[14px] leading-none text-white">
        You left {groupName}
      </span>
    </div>
  );
}

export default GroupLeaveToast;
