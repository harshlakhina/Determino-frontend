import { useEffect, useLayoutEffect, useRef } from "react";

import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { loadMoreChatMessagesRequest } from "../slice";
import type { ChatMessagesProps } from "../types";

import ChatMessage from "./chatMessage";
import ChatEmptyState from "./chatMessageEmptyState";

function ChatMessages({
  messages,
  currentUserId,
  isLoading,
  conversationId,
  getMoreChatMessagesLoading,
  hasMoreChatMessages,
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const previousScrollHeightRef = useRef(0);
  const isLoadingMoreRef = useRef(false);
  const hasInitialScrolledRef = useRef(false);
  const isNearBottomRef = useRef(true);
  const previousMessageCountRef = useRef(messages.length);

  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // Initial messages load
    if (!hasInitialScrolledRef.current && messages.length > 0) {
      container.scrollTop = container.scrollHeight;
      hasInitialScrolledRef.current = true;
      previousMessageCountRef.current = messages.length;
      return;
    }

    // Older messages loaded
    if (isLoadingMoreRef.current) {
      const scrollHeightDifference =
        container.scrollHeight - previousScrollHeightRef.current;

      container.scrollTop = scrollHeightDifference;

      isLoadingMoreRef.current = false;
      previousMessageCountRef.current = messages.length;

      return;
    }

    // New message received
    const hasNewMessage = messages.length > previousMessageCountRef.current;

    if (hasNewMessage) {
      const latestMessage = messages[messages.length - 1];

      const isOwnMessage = latestMessage?.sender.id === currentUserId;

      // Own message -> always go to bottom
      // Other user's message -> only go to bottom when already near bottom
      if (isOwnMessage || isNearBottomRef.current) {
        container.scrollTop = container.scrollHeight;
      }
    }

    previousMessageCountRef.current = messages.length;
  }, [messages, currentUserId]);

  useEffect(() => {
    if (!getMoreChatMessagesLoading) {
      isLoadingMoreRef.current = false;
    }
  }, [getMoreChatMessagesLoading]);

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const container = event.currentTarget;

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    isNearBottomRef.current = distanceFromBottom < 100;

    if (
      container.scrollTop !== 0 ||
      !conversationId ||
      getMoreChatMessagesLoading ||
      isLoadingMoreRef.current ||
      !hasMoreChatMessages
    ) {
      return;
    }

    const oldestMessage = messages[0];

    if (!oldestMessage) {
      return;
    }

    previousScrollHeightRef.current = container.scrollHeight;

    isLoadingMoreRef.current = true;

    dispatch(
      loadMoreChatMessagesRequest({
        conversationId,
        limit: 30,
        before: oldestMessage.id,
      }),
    );
  };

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
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5 px-2.5 py-4 sm:px-5 sm:py-5">
        {getMoreChatMessagesLoading && (
          <div className="flex items-center justify-center py-3">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
              <span>Loading older messages...</span>
            </div>
          </div>
        )}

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
