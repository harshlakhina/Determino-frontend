import { useParams } from "react-router-dom";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { socket } from "@/common/socket/socket";

import GroupChatHeader from "./groupChatHeader";
import ChatInput from "./chatInput";

import { getAllChatMessagesRequest } from "../slice";
import ChatMessages from "./chatMessages";

function GroupChatPage() {
  const { groupId } = useParams<{ groupId: string }>();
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
    if (!conversationId) return;

    socket.emit("joinConversation", conversationId);
  };

  useEffect(() => {
    if (!groupId || !accessToken || !conversationId) return;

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

          <ChatInput conversationId={conversationId} />
        </div>
      </main>
    </div>
  );
}

export default GroupChatPage;
