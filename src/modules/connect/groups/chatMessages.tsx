import { useEffect, useRef } from "react";
import type { ChatMessagesProps } from "../types";
import ChatMessage from "./chatMessage";
import ChatEmptyState from "./chatMessageEmptyState";
function ChatMessages({
  messages,
  currentUserId,
  isLoading,
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className={`flex ${
              item % 2 === 0 ? "justify-end" : "items-end gap-2"
            }`}
          >
            {item % 2 !== 0 && (
              <div className="h-8 w-8 shrink-0 animate-pulse rounded-[8px] bg-gray-200" />
            )}

            <div
              className={`h-14 animate-pulse rounded-[14px] bg-gray-100 ${
                item % 2 === 0 ? "w-[55%]" : "w-[45%]"
              }`}
            />
          </div>
        ))}
      </div>
    );
  }

  if (!messages?.length) {
    return <ChatEmptyState />;
  }

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          isOwn={message.sender.id === currentUserId}
        />
      ))}

      <div ref={messagesEndRef} />
    </div>
  );
}

export default ChatMessages;
