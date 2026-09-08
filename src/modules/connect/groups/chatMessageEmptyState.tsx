import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";

function ChatEmptyState() {
  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <div className="flex max-w-[280px] flex-col items-center text-center">
        {/* Icon */}
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50">
          <Icon icon={ICONS.message} className="h-5 w-5 text-primary-500" />
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-text-primary">
          No messages yet
        </h3>

        {/* Description */}
        <p className="mt-1 text-[11px] leading-4 text-text-secondary">
          Start the conversation by sending your first message.
        </p>
      </div>
    </div>
  );
}

export default ChatEmptyState;
