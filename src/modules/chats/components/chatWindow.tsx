import { Icon } from "@iconify/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import MessageInput from "./messageInput";
import type { ChatWindowComponentProps } from "@/modules/profile/types";
import { socket } from "@/common/socket/socket";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import {
  addOptimisticChatMessage,
  getAllChatMessagesRequest,
  loadMoreChatMessagesRequest,
  markChatMessageDeleted,
} from "@/modules/connect/slice";
import ChatMessages from "@/modules/connect/groups/chatMessage";
import type { ChatMessage, TypingUserData } from "@/modules/connect";
import StudyCreatorTyping from "@/modules/connect/groups/studyCreatorTyping";
import { markConversationReadRequest } from "@/modules/profile/slice";
import { useNavigate } from "react-router-dom";

function ChatWindow({
  selectedConversationId,
  friends,
  onBack,
}: ChatWindowComponentProps) {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  const [isOtherUserTyping, setIsOtherUserTyping] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const previousScrollHeightRef = useRef(0);
  const isLoadingMoreRef = useRef(false);
  const hasInitialScrolledRef = useRef(false);
  const isNearBottomRef = useRef(true);
  const previousMessageCountRef = useRef(0);

  const {
    getAllChatMessagesLoading,
    getAllChatMessagesData,
    getAllChatMessagesError,
    getMoreChatMessagesLoading,
    hasMoreChatMessages,
  } = useAppSelector((state) => state.connect);

  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);

  const selectedFriend = friends.find(
    (friend) => friend.conversationId === selectedConversationId,
  );

  // --------------------------------
  // Join conversation
  // --------------------------------

  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    socket.emit("joinConversation", selectedConversationId);
    console.log("Joined conversation:", selectedConversationId);

    socket.emit(
      "markConversationRead",
      selectedConversationId,
      (data: { success: boolean; data: { conversationId: string } }) => {
        if (data.success) {
          dispatch(markConversationReadRequest(data.data.conversationId));
        }
      },
    );
  }, [selectedConversationId]);

  // New message
  useEffect(() => {
    const handleNewMessage = (message: ChatMessage) => {
      dispatch(addOptimisticChatMessage(message));
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [dispatch]);

  useEffect(() => {
    const handleMessageDeleted = (data: { id: string; isDeleted: boolean }) => {
      dispatch(markChatMessageDeleted(data.id));
    };

    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.off("messageDeleted", handleMessageDeleted);
    };
  }, [dispatch]);

  // User typing
  useEffect(() => {
    if (!selectedConversationId) {
      setIsOtherUserTyping(false);
      return;
    }

    const handleUserTyping = (data: TypingUserData) => {
      // Ignore my own typing event
      if (data.userId === currentUserId) {
        return;
      }

      setIsOtherUserTyping(true);
    };

    const handleUserStoppedTyping = (data: TypingUserData) => {
      if (data.userId === currentUserId) {
        return;
      }

      if (data.userId !== selectedFriend?.user.id) {
        return;
      }

      setIsOtherUserTyping(false);
    };

    socket.on("userTyping", handleUserTyping);
    socket.on("userStoppedTyping", handleUserStoppedTyping);

    return () => {
      socket.off("userTyping", handleUserTyping);
      socket.off("userStoppedTyping", handleUserStoppedTyping);
    };
  }, [selectedConversationId, selectedFriend?.user.id, currentUserId]);

  // --------------------------------
  // Reset scroll when conversation changes
  // --------------------------------

  useEffect(() => {
    hasInitialScrolledRef.current = false;
    isLoadingMoreRef.current = false;
    isNearBottomRef.current = true;
    previousMessageCountRef.current = 0;
    previousScrollHeightRef.current = 0;
  }, [selectedConversationId]);

  // --------------------------------
  // Get first messages
  // --------------------------------

  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    dispatch(
      getAllChatMessagesRequest({
        conversationId: selectedConversationId,
        limit: 30,
        before: "",
      }),
    );
  }, [selectedConversationId, dispatch]);

  // --------------------------------
  // Scroll handling
  // --------------------------------

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    // First messages loaded
    if (!hasInitialScrolledRef.current && getAllChatMessagesData.length > 0) {
      container.scrollTop = container.scrollHeight;

      hasInitialScrolledRef.current = true;
      previousMessageCountRef.current = getAllChatMessagesData.length;

      return;
    }

    // Older messages loaded
    if (isLoadingMoreRef.current) {
      const newScrollHeight = container.scrollHeight;

      const scrollHeightDifference =
        newScrollHeight - previousScrollHeightRef.current;

      container.scrollTop = scrollHeightDifference;

      isLoadingMoreRef.current = false;

      previousMessageCountRef.current = getAllChatMessagesData.length;

      return;
    }

    // New message received
    const hasNewMessage =
      getAllChatMessagesData.length > previousMessageCountRef.current;

    if (hasNewMessage) {
      const latestMessage =
        getAllChatMessagesData[getAllChatMessagesData.length - 1];

      const isOwnMessage = latestMessage?.sender?.id === currentUserId;

      if (isOwnMessage || isNearBottomRef.current) {
        container.scrollTop = container.scrollHeight;
      }
    }

    previousMessageCountRef.current = getAllChatMessagesData.length;
  }, [getAllChatMessagesData, currentUserId]);

  // --------------------------------
  // Scroll event
  // --------------------------------

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const container = event.currentTarget;

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    isNearBottomRef.current = distanceFromBottom < 100;

    // Not at top
    if (container.scrollTop !== 0) {
      return;
    }

    // No conversation
    if (!selectedConversationId) {
      return;
    }

    // Already loading
    if (getMoreChatMessagesLoading) {
      return;
    }

    // Prevent duplicate API calls
    if (isLoadingMoreRef.current) {
      return;
    }

    // No more messages
    if (!hasMoreChatMessages) {
      return;
    }

    const oldestMessage = getAllChatMessagesData[0];

    if (!oldestMessage) {
      return;
    }

    // Save current scroll height
    previousScrollHeightRef.current = container.scrollHeight;

    isLoadingMoreRef.current = true;

    dispatch(
      loadMoreChatMessagesRequest({
        conversationId: selectedConversationId,
        limit: 30,
        before: oldestMessage.id,
      }),
    );
  };

  // --------------------------------
  // No conversation
  // --------------------------------

  if (!selectedConversationId) {
    return renderNoConversation();
  }

  // --------------------------------
  // Find selected friend
  // --------------------------------

  if (!selectedFriend) {
    return renderConversationNotFound();
  }

  const fullName = `${selectedFriend.user.firstName} ${selectedFriend.user.lastName}`;

  const initials =
    selectedFriend.user.firstName.charAt(0) +
    selectedFriend.user.lastName.charAt(0);

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-background-primary">
      {renderHeader(selectedFriend, fullName, initials)}

      {renderMessages()}

      <div className="relative z-30 shrink-0">
        <StudyCreatorTyping
          isVisible={isOtherUserTyping}
          userName={`${selectedFriend.user.firstName} is typing`}
        />

        <div className="relative z-40">
          <MessageInput conversationId={selectedConversationId} />
        </div>
      </div>
    </section>
  );

  // --------------------------------
  // No conversation
  // --------------------------------

  function renderNoConversation() {
    return (
      <section className="flex min-h-0 flex-1 items-center justify-center bg-background-primary">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
            <Icon
              icon="solar:chat-round-line-linear"
              className="text-2xl text-primary-600"
            />
          </div>

          <h2 className="text-lg font-semibold text-text-primary">
            Select a conversation
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Choose someone to start chatting.
          </p>
        </div>
      </section>
    );
  }

  // --------------------------------
  // Conversation not found
  // --------------------------------

  function renderConversationNotFound() {
    return (
      <section className="flex min-h-0 flex-1 items-center justify-center bg-background-primary">
        <p className="text-sm text-gray-500">Conversation not found</p>
      </section>
    );
  }

  // --------------------------------
  // Header
  // --------------------------------

  function renderHeader(
    friend: (typeof friends)[number],
    name: string,
    initials: string,
  ) {
    return (
      <div className="flex shrink-0 items-center justify-between border-b border-border-light bg-white px-4 py-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-text-secondary transition hover:bg-primary-50 hover:text-primary-600 md:hidden"
          >
            <Icon icon="lucide:arrow-left" className="text-lg" />
          </button>
          <div className="h-9 w-9 overflow-hidden rounded-full bg-primary-100">
            {friend.user.avatar ? (
              <img
                src={friend.user.avatar}
                alt={name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-primary-600">
                {initials}
              </div>
            )}
          </div>

          <div>
            <p className="text-sm font-semibold text-text-primary">{name}</p>

            <p className="text-[11px] text-gray-400">Conversation</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/profile/${friend.user.id}`)}
          className="hidden rounded-lg px-2.5 py-1.5 text-xs font-medium text-primary-600 hover:bg-primary-50 sm:block"
        >
          View profile
        </button>
      </div>
    );
  }

  // --------------------------------
  // Messages
  // --------------------------------

  function renderMessages() {
    if (getAllChatMessagesLoading) {
      return renderLoading();
    }

    if (getAllChatMessagesError) {
      return renderError();
    }

    if (getAllChatMessagesData.length === 0) {
      return renderEmpty();
    }

    return renderMessageList();
  }

  // --------------------------------
  // Loading
  // --------------------------------

  function renderLoading() {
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

  // --------------------------------
  // Error
  // --------------------------------

  function renderError() {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-500">
          {getAllChatMessagesError}
        </div>
      </div>
    );
  }

  // --------------------------------
  // Empty
  // --------------------------------

  function renderEmpty() {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
          <Icon
            icon="solar:chat-round-line-linear"
            className="text-2xl text-primary-600"
          />
        </div>

        <p className="text-sm font-medium text-text-primary">No messages yet</p>

        <p className="mt-1 text-xs text-gray-400">
          Send a message to start chatting.
        </p>
      </div>
    );
  }

  // --------------------------------
  // Message list
  // --------------------------------

  function renderMessageList() {
    return (
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
      >
        {getMoreChatMessagesLoading && (
          <div className="flex items-center justify-center py-3">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-primary-600" />

              <span>Loading older messages...</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {getAllChatMessagesData.map((message) => {
            const isMine = message.sender?.id === currentUserId;

            return (
              <ChatMessages
                key={message.id}
                message={message}
                isOwn={isMine}
                conversationId={selectedConversationId ?? undefined}
              />
            );
          })}
        </div>
      </div>
    );
  }
}

export default ChatWindow;
