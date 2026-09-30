import { Icon } from "@iconify/react";

import MessageInput from "./messageInput";
import type { ChatWindowComponentProps } from "@/modules/profile/types";
import { useEffect } from "react";
import { socket } from "@/common/socket/socket";

function ChatWindow({
  selectedConversationId,
  friends,
}: ChatWindowComponentProps) {
  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    socket.emit("joinConversation", selectedConversationId);

    console.log("Joined conversation:", selectedConversationId);
  }, [selectedConversationId]);
  if (selectedConversationId === null) {
    return (
      <section className="flex min-h-0 min-w-0 flex-1 items-center justify-center bg-background-primary">
        <div className="flex max-w-sm flex-col items-center px-6 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
            <Icon
              icon="solar:chat-round-line-linear"
              className="text-3xl text-primary-600"
            />
          </div>

          <h2 className="text-lg font-semibold text-text-primary">
            Select a conversation
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Choose someone from your conversations to start chatting.
          </p>
        </div>
      </section>
    );
  }

  const selectedFriend = friends.find(
    (friend) => friend.conversationId === selectedConversationId,
  );

  if (!selectedFriend) {
    return (
      <section className="flex min-h-0 min-w-0 flex-1 items-center justify-center bg-background-primary">
        <p className="text-sm text-gray-500">Conversation not found</p>
      </section>
    );
  }

  const fullName = `${selectedFriend.user.firstName} ${selectedFriend.user.lastName}`;

  const initials = `${selectedFriend.user.firstName.charAt(
    0,
  )}${selectedFriend.user.lastName.charAt(0)}`;

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-background-primary">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border-light px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          {/* Avatar */}
          <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-primary-100 sm:h-9 sm:w-9">
            {selectedFriend.user.avatar ? (
              <img
                src={selectedFriend.user.avatar}
                alt={fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-primary-600">
                {initials}
              </div>
            )}
          </div>

          {/* User info */}
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-1.5">
              <p className="truncate text-xs font-bold text-text-primary sm:text-sm">
                {fullName}
              </p>
            </div>

            <p className="text-[10px] text-gray-400 sm:text-[11px]">
              Conversation
            </p>
          </div>
        </div>

        <button
          type="button"
          className="shrink-0 text-[10px] font-semibold text-primary-600 sm:text-xs"
        >
          View profile
        </button>
      </div>

      {/* Messages */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 sm:px-4 sm:py-3">
        {selectedFriend.lastMessage ? (
          <div className="flex flex-col items-start">
            <div className="max-w-[80%] rounded-xl border border-border-light bg-gray-100 px-3 py-2 text-xs leading-4 text-text-primary sm:max-w-[70%] sm:text-[13px]">
              {selectedFriend.lastMessage}
            </div>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-gray-400">
              No messages yet. Start the conversation!
            </p>
          </div>
        )}
      </div>

      {/* Input */}
      <MessageInput />
    </section>
  );
}

export default ChatWindow;
