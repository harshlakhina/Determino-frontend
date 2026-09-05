import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";

function ChatInput() {
  return (
    <div className="z-10 shrink-0 border-t border-neutral-200 bg-white px-3 py-3 sm:px-5 sm:py-4 lg:px-8">
      <div className="flex w-full items-center gap-2">
        {/* Input */}
        <div className="flex min-h-[40px] min-w-0 flex-1 items-center rounded-[10px] border border-neutral-300 bg-neutral-50 px-3 transition-colors focus-within:border-primary-400 focus-within:bg-white sm:min-h-[42px]">
          <input
            type="text"
            placeholder="Type a message..."
            className="w-full min-w-0 bg-transparent text-[12px] text-text-primary outline-none placeholder:text-text-secondary sm:text-[13px]"
          />
        </div>

        {/* Send */}
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-primary-500 text-white transition-colors hover:bg-primary-600 active:scale-95 sm:h-[42px] sm:w-[42px]"
          aria-label="Send message"
        >
          <Icon
            icon={ICONS.send}
            className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
          />
        </button>
      </div>
    </div>
  );
}

export default ChatInput;
