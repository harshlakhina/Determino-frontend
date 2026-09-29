import { Icon } from "@iconify/react";
import RHFTextField from "@/common/form/rhfTextField";

function MessageInput() {
  return (
    <div className="shrink-0 border-t border-border-light bg-background-primary px-2 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-2 sm:py-3">
      <div className="flex items-center gap-2 rounded-full  px-2">
        <div className="min-w-0 flex-1">
          <RHFTextField
            name="content"
            placeholder="Send a Message..."
            className="!rounded-full"
          />
        </div>

        {/* Send */}
        <button
          type="submit"
          aria-label="Send message"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5146e5] text-white transition hover:bg-[#463bd1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
        >
          <Icon icon="mdi:send" className="h-[15px] w-[15px]" />
        </button>
      </div>
    </div>
  );
}

export default MessageInput;
