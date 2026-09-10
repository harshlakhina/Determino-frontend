import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { socket } from "@/common/socket/socket";

import GroupChatHeader from "./groupChatHeader";
import ChatInput from "./chatInput";
import ChatMessages from "./chatMessages";
import GroupOnlineMembers from "./groupOnlineMembers";

import {
  addOptimisticChatMessage,
  getAllChatMessagesRequest,
  rollbackDeleteChatMessage,
  markChatMessageDeleted,
  groupChatDetailRequest,
} from "../slice";

import type { ChatMessage } from "../types";
import GroupChatSkeleton from "../skeleton/groupChatSkeleton";

function GroupChatPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const [typingUsers, setTypingUsers] = useState<
    { userId: string; name: string }[]
  >([]);

  const dispatch = useAppDispatch();

  const group = useAppSelector((state) => state.connect.groupChatDetailData);

  const accessToken = useAppSelector((state) => state.auth.user?.accessToken);

  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);
  const groupChatDetailLoading = useAppSelector(
    (state) => state.connect.groupChatDetailLoading,
  );

  const {
    getAllChatMessagesData,
    getAllChatMessagesLoading,
    hasMoreChatMessages,
    getMoreChatMessagesLoading,
    groupChatDetailData,
  } = useAppSelector((state) => state.connect);

  const conversationId = groupChatDetailData?.conversationId;

  // Get group chat detail
  useEffect(() => {
    if (!groupId) return;

    dispatch(groupChatDetailRequest(groupId));
  }, [groupId, dispatch]);

  // Get messages after conversationId is available
  useEffect(() => {
    if (!conversationId) return;

    dispatch(
      getAllChatMessagesRequest({
        conversationId,
        limit: 30,
        before: "",
      }),
    );
  }, [conversationId, dispatch]);

  // Socket connection
  useEffect(() => {
    if (!conversationId || !accessToken) return;

    socket.auth = {
      token: accessToken,
    };

    const joinConversation = () => {
      socket.emit("joinConversation", conversationId);
    };

    if (socket.connected) {
      joinConversation();
    } else {
      socket.once("connect", joinConversation);
      socket.connect();
    }

    return () => {
      socket.off("connect", joinConversation);
      socket.disconnect();
    };
  }, [conversationId, accessToken]);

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

  // Typing
  useEffect(() => {
    const handleUserTyping = (data: { userId: string; name: string }) => {
      setTypingUsers((users) => {
        if (users.some((user) => user.userId === data.userId)) {
          return users;
        }

        return [...users, data];
      });
    };

    socket.on("userTyping", handleUserTyping);

    return () => {
      socket.off("userTyping", handleUserTyping);
    };
  }, []);

  // Stop typing
  useEffect(() => {
    const handleUserStoppedTyping = (data: {
      userId: string;
      name: string;
    }) => {
      setTypingUsers((users) =>
        users.filter((user) => user.userId !== data.userId),
      );
    };

    socket.on("userStoppedTyping", handleUserStoppedTyping);

    return () => {
      socket.off("userStoppedTyping", handleUserStoppedTyping);
    };
  }, []);

  // Delete error
  useEffect(() => {
    const handleDeleteMessageError = (error: { messageId?: string }) => {
      if (!error.messageId) return;

      dispatch(rollbackDeleteChatMessage(error.messageId));
    };

    socket.on("deleteMessageError", handleDeleteMessageError);

    return () => {
      socket.off("deleteMessageError", handleDeleteMessageError);
    };
  }, [dispatch]);

  // Message deleted
  useEffect(() => {
    const handleMessageDeleted = (data: { id: string; isDeleted: boolean }) => {
      dispatch(markChatMessageDeleted(data.id));
    };

    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.off("messageDeleted", handleMessageDeleted);
    };
  }, [dispatch]);

  if (groupChatDetailLoading) {
    return <GroupChatSkeleton />;
  }

  return (
    <div className="flex h-[100dvh] min-h-0 w-full overflow-hidden bg-[#f8f8fb]">
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <GroupChatHeader group={group} />

        <main className="min-h-0 flex-1 overflow-hidden">
          <div className="flex h-full min-h-0 flex-col">
            <ChatMessages
              messages={getAllChatMessagesData}
              currentUserId={currentUserId}
              isLoading={getAllChatMessagesLoading}
              conversationId={conversationId}
              hasMoreChatMessages={hasMoreChatMessages}
              getMoreChatMessagesLoading={getMoreChatMessagesLoading}
            />

            {/* Typing */}
            <div
              className={`shrink-0 overflow-hidden transition-all duration-200 ${
                typingUsers.length ? "max-h-8 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-3 pb-1.5 sm:px-5">
                <div className="flex items-center gap-1.5 text-[9px] text-gray-400">
                  <span className="flex items-center gap-0.5">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-gray-400" />
                  </span>

                  <span>
                    {typingUsers.map((user) => user.name).join(", ")}{" "}
                    {typingUsers.length === 1 ? "is" : "are"} typing
                  </span>
                </div>
              </div>
            </div>

            <ChatInput conversationId={conversationId} />
          </div>
        </main>
      </section>

      <GroupOnlineMembers />
    </div>
  );
}

export default GroupChatPage;
