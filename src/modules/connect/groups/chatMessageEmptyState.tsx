import { Icon } from "@iconify/react";

function ChatEmptyState() {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center px-4">
      <div className="flex max-w-[260px] flex-col items-center text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eeedff]">
          <Icon
            icon="mdi:message-text-outline"
            className="h-5 w-5 text-[#5146e5]"
          />
        </div>

        <h3 className="mt-3 text-sm font-semibold text-[#242631]">
          No messages yet
        </h3>

        <p className="mt-1 text-[10px] leading-4 text-gray-400">
          Start the conversation by sending your first message.
        </p>
      </div>
    </div>
  );
}

export default ChatEmptyState;
