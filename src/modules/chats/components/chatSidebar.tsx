import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";

import ChatSidebarSkeleton from "./chatSidebarSkeleton";
import type { ChatSidebarProps, FriendsData } from "@/modules/profile/types";
import RHFTextField from "@/common/form/rhfTextField";
import { ICONS } from "@/common/constants/icons";
import { socket } from "@/common/socket/socket";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { conversationUpdatedRequest } from "@/modules/profile/slice";

function ChatSidebar({
  selectedConversationId,
  onSelectConversation,
  isLoading,
  friends,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: ChatSidebarProps) {
  const disapatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all");
  const conversationListRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const handleConversationUpdated = (data: { data: FriendsData }) => {
      if (data.data.conversationId !== selectedConversationId) {
        disapatch(conversationUpdatedRequest(data.data));
      }
    };

    socket.on("conversationUpdated", handleConversationUpdated);

    return () => {
      socket.off("conversationUpdated", handleConversationUpdated);
    };
  }, [selectedConversationId]);

  const handleScroll = () => {
    const element = conversationListRef.current;

    if (!element) {
      return;
    }

    if (!hasMore || isLoadingMore) {
      return;
    }

    const isNearBottom =
      element.scrollTop + element.clientHeight >= element.scrollHeight - 50;

    if (isNearBottom) {
      onLoadMore();
    }
  };

  const filteredFriends = useMemo(() => {
    if (activeTab === "unread") {
      return friends.filter((friend) => friend.unreadCount > 0);
    }

    return friends;
  }, [activeTab, friends]);

  if (isLoading) {
    return <ChatSidebarSkeleton />;
  }

  return (
    <aside className="hidden min-h-0 shrink-0 flex-col border-r border-border-light bg-background-primary md:flex md:w-72 lg:w-[300px]">
      {/* Header */}
      <div className="shrink-0 px-4 pt-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-bold text-text-primary">Messages</h2>

          <RHFTextField
            name="search"
            placeholder="Search messages"
            leftIcon={<Icon icon="lucide:search" className="text-gray-500" />}
            className="rounded-xl border-0 bg-gray-100 py-1.5 pl-9 pr-3 text-sm focus:border-0 focus:ring-0"
          />
        </div>

        {/* Tabs */}
        <div className="mt-2.5 flex gap-4 border-b border-border-light">
          {(["all", "unread"] as const).map((tab) => {
            const isActive = tab === activeTab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`-mb-px border-b-2 pb-1.5 text-xs font-semibold capitalize transition-colors ${
                  isActive
                    ? "border-primary-600 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conversation List */}
      <ul
        ref={conversationListRef}
        onScroll={handleScroll}
        className="min-h-0 flex-1 overflow-y-auto"
      >
        {filteredFriends.map((friend) => {
          const isSelected = selectedConversationId === friend.conversationId;

          const fullName = `${friend.user.firstName} ${friend.user.lastName}`;

          return (
            <li key={friend.conversationId}>
              <button
                type="button"
                onClick={() => onSelectConversation(friend.conversationId)}
                className={`flex w-full items-center gap-2.5 border-l-4 px-4 py-3 text-left transition ${
                  isSelected
                    ? "border-primary-600 bg-primary-50"
                    : "border-transparent hover:bg-gray-50"
                }`}
              >
                {/* Avatar */}
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-primary-100">
                  {friend.user.avatar ? (
                    <img
                      src={friend.user.avatar}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary-100 text-sm font-semibold text-primary-600">
                      {friend.user.firstName.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Conversation Content */}
                <div className="relative min-h-10 min-w-0 flex-1">
                  <div className="min-w-0 pr-8">
                    <p className="truncate text-sm font-semibold leading-5 text-text-primary">
                      {fullName}
                    </p>

                    <p className="mt-0.5 truncate text-xs leading-4 text-gray-500">
                      {friend.lastMessage?.content || "No messages yet"}
                    </p>
                  </div>

                  {/* Unread Count */}
                  {friend.unreadCount > 0 && (
                    <span className="absolute right-0 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-full bg-primary-200 px-1.5 text-[10px] font-semibold leading-none text-primary-700">
                      {friend.unreadCount > 99 ? "99+" : friend.unreadCount}
                    </span>
                  )}
                </div>
              </button>
            </li>
          );
        })}

        {/* Empty State */}
        {filteredFriends.length === 0 && (
          <p className="p-5 text-center text-xs text-gray-500">
            No friends found
          </p>
        )}

        {/* Loading More */}
        {isLoadingMore && (
          <li className="flex w-full items-center justify-center py-2">
            <Icon
              icon={ICONS.loading}
              className="h-6 w-6 animate-spin text-text-primary"
            />
          </li>
        )}
      </ul>
    </aside>
  );
}

export default ChatSidebar;
