import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import ChatSidebar from "../components/chatSidebar";
import ChatWindow from "../components/chatWindow";
import MessageHeader from "../components/messageHeader";
import { getAllFriendsRequest } from "@/modules/profile/slice";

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
