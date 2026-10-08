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
  onBack,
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
    <aside className="flex min-h-0 w-full shrink-0 flex-col border-r border-border-light bg-background-primary md:w-72 lg:w-[300px]">
      {" "}
      {/* Header */}
      <div className="shrink-0 px-4 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary-100 bg-primary-50 text-primary-600 transition-all duration-200 hover:bg-primary-100 active:scale-95"
          >
            <Icon icon="lucide:arrow-left" className="text-lg" />
          </button>

          <div className="min-w-0">
            <h2 className="text-lg font-bold leading-tight text-text-primary">
              Messages
            </h2>

            <p className="mt-0.5 text-[11px] text-text-secondary">
              Your conversations
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mt-4">
          <RHFTextField
            name="search"
            placeholder="Search conversations..."
            leftIcon={
              <Icon icon="lucide:search" className="text-primary-500" />
            }
            className="rounded-xl border border-border-light bg-background-secondary py-2 pl-10 pr-3 text-sm transition-all placeholder:text-text-secondary focus:border-primary-300 focus:bg-background-card focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {/* Tabs */}
        <div className="mt-4 flex items-center gap-5 border-b border-border-light">
          {(["all", "unread"] as const).map((tab) => {
            const isActive = tab === activeTab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative -mb-px px-1 pb-2.5 text-xs font-semibold capitalize transition-colors ${
                  isActive
                    ? "text-primary-600"
                    : "text-text-secondary hover:text-text-primary"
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
