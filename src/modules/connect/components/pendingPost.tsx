import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import type { PendingPostProps } from "../types";

const PendingPost = ({ name }: PendingPostProps) => {
  return (
    <div className="w-full rounded-[20px] border border-gray-200 bg-white px-4 py-4 sm:px-7 sm:py-6">
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Loading Icon */}
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          {/* Spinning ring */}
          <div className="absolute -inset-1 animate-spin rounded-full border-2 border-[#e4e2ff] border-t-[#5B4FF5]" />

          {/* User icon */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
            <Icon icon={ICONS.user} className="text-2xl" />
          </div>
        </div>

        {/* User info */}
        <div className="min-w-0 flex flex-col">
          <span className="truncate text-base font-semibold leading-6 text-gray-900 sm:text-[18px] sm:leading-6">
            {name}
          </span>

          <div className="flex items-center">
            <span className="text-[15px] font-medium leading-5 text-[#5B4FF5] sm:text-[16px]">
              Posting
            </span>

            {/* Loading dots */}
            <span className="ml-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#aaa4f8] [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#aaa4f8] [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#aaa4f8]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingPost;
