import { useEffect, useRef } from "react";

import type { ChatMessagesProps } from "../types";
import ChatMessage from "./chatMessage";
import ChatEmptyState from "./chatMessageEmptyState";

function ChatMessages({
  messages,
  currentUserId,
  isLoading,
  conversationId,
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!messages?.length) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-5">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className={`flex ${
                item % 2 === 0 ? "justify-end" : "items-end gap-1.5"
              }`}
            >
              {item % 2 !== 0 && (
                <div className="h-7 w-7 shrink-0 animate-pulse rounded-full bg-gray-200" />
              )}

              <div
                className={`animate-pulse rounded-xl bg-gray-200 ${
                  item % 2 === 0
                    ? "h-10 w-[50%] sm:w-[38%]"
                    : "h-11 w-[58%] sm:w-[43%]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!messages?.length) {
    return <ChatEmptyState />;
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5 px-2.5 py-4 sm:px-5 sm:py-5">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            isOwn={message.sender.id === currentUserId}
            conversationId={conversationId}
          />
        ))}

        <div ref={messagesEndRef} className="h-px shrink-0" />
      </div>
    </div>
  );
}

export default ChatMessages;
