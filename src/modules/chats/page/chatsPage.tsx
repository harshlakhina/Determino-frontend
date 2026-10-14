import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import ChatSidebar from "../components/chatSidebar";
import ChatWindow from "../components/chatWindow";
import MessageHeader from "../components/messageHeader";

import { useChatSocket } from "@/common/hooks/useChatSocket";
import { useFriends } from "../hooks/useFriends";
import { useChatMessage } from "../hooks/useChatMessage";
import type { ChatFormValues } from "../types";

function ChatsPage() {
  const methods = useForm<ChatFormValues>();
  const navigate = useNavigate();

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

  const handleBack = () => {
    navigate(-1);
  };

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
  };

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

          <div className="mt-14 flex min-h-0 flex-1 sm:mt-16">
            {/* Desktop Chat Sidebar */}
            <div className="hidden min-h-0 md:flex">
              <ChatSidebar
                selectedConversationId={selectedConversationId}
                onSelectConversation={handleSelectConversation}
                isLoading={friendsLoading}
                friends={friends}
                hasMore={friendsHasMore}
                isLoadingMore={friendsLoadingMore}
                onLoadMore={handleLoadMoreFriends}
                onBack={handleBack}
              />
            </div>

            {/* Mobile Chat Sidebar */}
            {!selectedConversationId && (
              <div className="flex min-h-0 w-full md:hidden">
                <ChatSidebar
                  selectedConversationId={selectedConversationId}
                  onSelectConversation={handleSelectConversation}
                  isLoading={friendsLoading}
                  friends={friends}
                  hasMore={friendsHasMore}
                  isLoadingMore={friendsLoadingMore}
                  onLoadMore={handleLoadMoreFriends}
                  onBack={handleBack}
                />
              </div>
            )}

            {/* Chat Window */}
            <div
              className={`min-h-0 min-w-0 flex-1 ${
                !selectedConversationId ? "hidden md:flex" : "flex"
              }`}
            >
              <ChatWindow
                selectedConversationId={selectedConversationId}
                friends={friends}
                onBack={() => setSelectedConversationId(null)}
              />
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default ChatsPage;
