import type { ChatMessageProps } from "../types";

function ChatMessage({ message, isOwn }: ChatMessageProps) {
  const messageStatus = message.status;
  const initials = message.sender.name
    .split(" ")
    .map((name) => name.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const avatarColor = "#6366f1";

  const messageContent = message.isDeleted
    ? "This message was deleted"
    : message.content;

  if (isOwn) {
    return (
      <div className="flex w-full justify-end">
        <div className="max-w-[75%] min-w-0 sm:max-w-[60%]">
          <div
            className={`rounded-[12px] rounded-br-[3px] bg-primary-500 px-2.5 py-1.5 ${
              message.isDeleted ? "opacity-70" : ""
            }`}
          >
            <p
              className={`break-words text-[11px] leading-[17px] sm:text-[12px] ${
                message.isDeleted ? "italic text-white/70" : "text-white"
              }`}
            >
              {messageContent}
            </p>

            <p className="mt-0.5 flex items-center justify-end gap-1 text-[8px] leading-3 text-white/65">
              {time}

              {messageStatus === "sending" && <span>Sending...</span>}

              {messageStatus === "sent" && <span>✓</span>}

              {messageStatus === "failed" && <span>Failed</span>}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-end gap-1.5">
      {/* Avatar */}
      <div
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] text-[8px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[9px]"
        style={{ backgroundColor: avatarColor }}
      >
        {initials}
      </div>

      <div className="max-w-[75%] min-w-0 sm:max-w-[60%]">
        {/* Author */}
        <p className="mb-0.5 px-1 text-[9px] font-semibold leading-3 text-primary-500 sm:text-[10px]">
          {message.sender.name}
        </p>

        {/* Message */}
        <div
          className={`rounded-[12px] rounded-bl-[3px] bg-white px-2.5 py-1.5 shadow-sm ${
            message.isDeleted ? "opacity-70" : ""
          }`}
        >
          <p
            className={`break-words text-[11px] leading-[17px] sm:text-[12px] ${
              message.isDeleted
                ? "italic text-text-secondary"
                : "text-text-primary"
            }`}
          >
            {messageContent}
          </p>

          <p className="mt-0.5 text-right text-[8px] leading-3 text-text-secondary">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
