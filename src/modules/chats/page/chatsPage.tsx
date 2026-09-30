import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import ChatSidebar from "../components/chatSidebar";
import ChatWindow from "../components/chatWindow";
import MessageHeader from "../components/messageHeader";
import { getAllFriendsRequest } from "@/modules/profile/slice";
import { socket } from "@/common/socket/socket";

function ChatsPage() {
  const methods = useForm();

  const dispatch = useAppDispatch();

  const {
    friendsLoading,
    friends,
    friendsHasMore,
    friendsLoadingMore,
    friendsNextCursor,
  } = useAppSelector((state) => state.profile);

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  const accessToken = useAppSelector((state) => state.auth.user?.accessToken);

  const handleLoadMoreFriends = () => {
    if (!friendsHasMore || friendsLoadingMore || !friendsNextCursor) {
      return;
    }

    dispatch(
      getAllFriendsRequest({
        limit: 8,
        lastActivityAt: friendsNextCursor.lastActivityAt,
        conversationId: friendsNextCursor.conversationId,
      }),
    );
  };

  useEffect(() => {
    dispatch(
      getAllFriendsRequest({
        limit: 8,
      }),
    );
  }, [dispatch]);

  useEffect(() => {
    if (!accessToken) {
      return;
    }
    socket.auth = {
      token: accessToken,
    };
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);
  return (
    <FormProvider {...methods}>
      <div className="flex h-dvh flex-col overflow-hidden">
        <MessageHeader />

        <div className="flex min-h-0 flex-1">
          <ChatSidebar
            selectedConversationId={selectedConversationId}
            onSelectConversation={setSelectedConversationId}
            isLoading={friendsLoading}
            friends={friends}
            hasMore={friendsHasMore}
            isLoadingMore={friendsLoadingMore}
            onLoadMore={handleLoadMoreFriends}
          />

          <ChatWindow
            selectedConversationId={selectedConversationId}
            friends={friends}
          />
        </div>
      </div>
    </FormProvider>
  );
}

export default ChatsPage;
