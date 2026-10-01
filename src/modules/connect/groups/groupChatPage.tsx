import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { socket } from "@/common/socket/socket";

import GroupChatHeader from "./groupChatHeader";
import ChatInput from "./chatInput";
import ChatMessages from "./chatMessages";
import GroupOnlineMembers from "./groupOnlineMembers";
import StudyCreatorTyping from "./studyCreatorTyping";

import {
  addOptimisticChatMessage,
  getAllChatMessagesRequest,
  rollbackDeleteChatMessage,
  markChatMessageDeleted,
  groupChatDetailRequest,
  getGroupMembersRequest,
  clearGroupMembersState,
  getActiveGroupMembersRequest,
  addActiveGroupMember,
  removeActiveGroupMember,
  loadMoreGroupMembersRequest,
} from "../slice";

import type {
  ChatMessage,
  DeleteMessageErrorPayload,
  GetActiveGroupMembers,
  MessageDeletedPayload,
  TypingUserData,
} from "../types";

import GroupChatSkeleton from "../skeleton/groupChatSkeleton";
import GroupMembersDialog from "./groupMembersDialog";

function GroupChatPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const [typingUsers, setTypingUsers] = useState<TypingUserData[]>([]);
  const [isMembersDialogOpen, setIsMembersDialogOpen] = useState(false);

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
    getGroupMembersLoading,
    loadMoreGroupMembersLoading,
    getGroupMembersData,
    groupMembersPage,
    hasMoreGroupMembers,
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
      socket.emit(
        "joinConversation",
        conversationId,
        (response: { success: boolean }) => {
          if (response.success) {
            if (!groupId) return;
            dispatch(getActiveGroupMembersRequest(groupId));
          }
        },
      );
    };

    if (socket.connected) {
      joinConversation();
    } else {
      socket.on("connect", joinConversation);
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
    const handleUserTyping = (data: TypingUserData) => {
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
    const handleUserStoppedTyping = (data: TypingUserData) => {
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
    const handleDeleteMessageError = (error: DeleteMessageErrorPayload) => {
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
    const handleMessageDeleted = (data: MessageDeletedPayload) => {
      dispatch(markChatMessageDeleted(data.id));
    };

    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.off("messageDeleted", handleMessageDeleted);
    };
  }, [dispatch]);

  //online members
  useEffect(() => {
    const handleMemberOnline = (user: GetActiveGroupMembers) => {
      dispatch(addActiveGroupMember(user));
    };

    socket.on("userOnline", handleMemberOnline);

    return () => {
      socket.off("userOnline", handleMemberOnline);
    };
  }, [dispatch]);

  useEffect(() => {
    const handleMemberOffline = (data: { userid: string }) => {
      dispatch(removeActiveGroupMember(data.userid));
    };
    socket.on("userOffline", handleMemberOffline);
    return () => {
      socket.off("userOffline", handleMemberOffline);
    };
  }, [dispatch]);

  // Typing text
  const getTypingText = () => {
    const count = typingUsers.length;

    if (count === 0) {
      return "";
    } else if (count === 1) {
      return `${typingUsers[0].name} is typing`;
    } else if (count === 2) {
      return `${typingUsers[0].name} and ${typingUsers[1].name} are typing`;
    } else {
      const otherCount = count - 2;

      return `${typingUsers[0].name}, ${typingUsers[1].name} and ${otherCount} ${
        otherCount === 1 ? "other" : "others"
      } are typing`;
    }
  };

  const handleLoadMoreGroupMembers = () => {
    if (!groupId || !hasMoreGroupMembers || loadMoreGroupMembersLoading) {
      return;
    }

    dispatch(
      loadMoreGroupMembersRequest({
        groupId,
        page: groupMembersPage + 1,
        limit: 10,
      }),
    );
  };

  if (groupChatDetailLoading) {
    return <GroupChatSkeleton />;
  }

  return (
    <div className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-[#f8f8fb]">
      <GroupChatHeader
        group={group}
        onViewMembers={() => {
          if (!groupId) return;
          dispatch(
            getGroupMembersRequest({
              groupId,
              page: 1,
              limit: 10,
            }),
          );
          setIsMembersDialogOpen(true);
        }}
      />

      {/* Main Content */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Chat Section */}
        <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Messages */}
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
            </div>
          </main>
        </section>

        {/* Online Members */}
        <GroupOnlineMembers />
      </div>

      {/* FULL WIDTH CHAT FOOTER */}
      <div className="relative z-30 w-full shrink-0">
        {/* Typing Creature */}
        <StudyCreatorTyping
          isVisible={typingUsers.length > 0}
          userName={getTypingText()}
        />

        {/* Input must be above creature */}
        <div className="relative z-50 w-full">
          <ChatInput conversationId={conversationId} />
        </div>
      </div>

      <GroupMembersDialog
        open={isMembersDialogOpen}
        onClose={() => {
          setIsMembersDialogOpen(false);
          dispatch(clearGroupMembersState());
        }}
        members={getGroupMembersData}
        loading={getGroupMembersLoading}
        loadMoreLoading={loadMoreGroupMembersLoading}
        hasMore={hasMoreGroupMembers}
        group={group}
        currentUserId={currentUserId}
        onLoadMore={handleLoadMoreGroupMembers}
      />
    </div>
  );
}

export default GroupChatPage;
