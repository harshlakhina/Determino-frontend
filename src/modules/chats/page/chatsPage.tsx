import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import ChatSidebar from "../components/chatSidebar";
import ChatWindow from "../components/chatWindow";
import MessageHeader from "../components/messageHeader";
import { useChatSocket } from "@/common/hooks/useChatSocket";
import { useFriends } from "../hooks/useFriends";
import { useChatMessage } from "../hooks/useChatMessage";
import type { ChatFormValues } from "../types";

function ChatsPage() {
  const methods = useForm<ChatFormValues>();
  const { handleSubmit } = methods;
  useChatSocket();

  const {
    friends,
    friendsLoading,
    friendsLoadingMore,
    friendsHasMore,
    handleLoadMoreFriends,
  } = useFriends();

  const { sendMessage } = useChatMessage();

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  const onSubmit = (data: ChatFormValues) => {
    if (!selectedConversationId) {
      return;
    }

    sendMessage(selectedConversationId, data.content);
    methods.reset();
  };
  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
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
      </form>
    </FormProvider>
  );
}

export default ChatsPage;
