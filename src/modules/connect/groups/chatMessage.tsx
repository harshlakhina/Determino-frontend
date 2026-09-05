interface ChatMessageProps {
  sender?: string;
  initials?: string;
  message: string;
  time: string;
  isOwn?: boolean;
  avatarColor?: string;
}

function ChatMessage({
  sender,
  initials,
  message,
  time,
  isOwn = false,
  avatarColor = "#6658E8",
}: ChatMessageProps) {
  if (isOwn) {
    return (
      <div className="ml-auto flex max-w-[90%] justify-end sm:max-w-[55%]">
        <div className="min-w-0">
          <div className="rounded-[14px] rounded-br-[4px] bg-primary-500 px-3 py-2.5 sm:px-4">
            <p className="break-words text-[12px] leading-5 text-white sm:text-[13px]">
              {message}
            </p>

            <p className="mt-1 text-right text-[9px] text-white/70">{time}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex max-w-[90%] items-end gap-2 sm:max-w-[55%]">
      {/* Avatar */}
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[9px] font-bold text-white sm:h-8 sm:w-8 sm:text-[10px]"
        style={{ backgroundColor: avatarColor }}
      >
        {initials}
      </div>

      <div className="min-w-0">
        {/* Author */}
        <p className="mb-1 text-[10px] font-semibold text-primary-500 sm:text-[11px]">
          {sender}
        </p>

        {/* Message */}
        <div className="rounded-[14px] rounded-bl-[4px] bg-white px-3 py-2.5 shadow-sm sm:px-4">
          <p className="break-words text-[12px] leading-5 text-text-primary sm:text-[13px]">
            {message}
          </p>

          <p className="mt-1 text-right text-[9px] text-text-secondary">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
