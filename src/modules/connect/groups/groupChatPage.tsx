import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { socket } from "@/common/socket/socket";

import GroupChatHeader from "./groupChatHeader";
import ChatInput from "./chatInput";

import { addOptimisticChatMessage, getAllChatMessagesRequest } from "../slice";
import ChatMessages from "./chatMessages";
import type { ChatMessage } from "../types";

function GroupChatPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const [typingUsers, setTypingUsers] = useState<
    { userId: string; name: string }[]
  >([]);

  const dispatch = useAppDispatch();

  const group = useAppSelector((state) =>
    state.connect.getGroupsData.find((item) => item.id === groupId),
  );

  const accessToken = useAppSelector((state) => state.auth.user?.accessToken);

  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);

  const { getAllChatMessagesData, getAllChatMessagesLoading } = useAppSelector(
    (state) => state.connect,
  );

  const conversationId = group?.conversationId;

  const joinConversation = () => {
    if (!conversationId) {
      return;
    }

    socket.emit("joinConversation", conversationId);
  };

  // Socket connection
  useEffect(() => {
    if (!groupId || !accessToken || !conversationId) {
      return;
    }

    socket.auth = {
      token: accessToken,
    };

    socket.once("connect", joinConversation);
    socket.connect();

    return () => {
      console.log("GROUP CHAT CLEANUP");
      socket.disconnect();
    };
  }, [groupId, accessToken, conversationId]);

  // Get previous messages
  useEffect(() => {
    if (!conversationId) {
      return;
    }

    dispatch(
      getAllChatMessagesRequest({
        conversationId,
        limit: 30,
        before: "",
      }),
    );
  }, [conversationId, dispatch]);

  // Receive new messages
  useEffect(() => {
    const handleNewMessage = (message: ChatMessage) => {
      console.log("NEW MESSAGE:", message);

      dispatch(addOptimisticChatMessage(message));
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [dispatch]);

  // User started typing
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

  // User stopped typing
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

  return (
    <div className="flex h-screen min-h-0 flex-col overflow-hidden bg-white">
      <GroupChatHeader group={group} />

      <main className="min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full min-h-0 flex-col">
          <ChatMessages
            messages={getAllChatMessagesData}
            currentUserId={currentUserId}
            isLoading={getAllChatMessagesLoading}
          />

          {typingUsers.length > 0 && (
            <div className="px-4 py-1 text-xs text-gray-500">
              {typingUsers.map((user) => user.name).join(", ")}{" "}
              {typingUsers.length === 1 ? "is" : "are"} typing...
            </div>
          )}

          <ChatInput conversationId={conversationId} />
        </div>
      </main>
    </div>
  );
}

export default GroupChatPage;
