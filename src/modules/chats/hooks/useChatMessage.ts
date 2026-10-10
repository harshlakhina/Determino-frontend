import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { socket } from "@/common/socket/socket";
import type {
  ChatMessage,
  SendMessageErrorPayload,
  SendMessageResponse,
} from "@/modules/connect";
import {
  addOptimisticChatMessage,
  replaceOptimisticMessage,
  updateChatMessageStatus,
} from "@/modules/connect/slice";
import { useEffect } from "react";

export function useChatMessage() {
  const dispatch = useAppDispatch();
  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);

  useEffect(() => {
    const handleSendMessageError = (error: SendMessageErrorPayload) => {
      if (!error.messageId) return;

      dispatch(
        updateChatMessageStatus({
          messageId: error.messageId,
          status: "failed",
        }),
      );
    };

    socket.on("sendMessageError", handleSendMessageError);

    return () => {
      socket.off("sendMessageError", handleSendMessageError);
    };
  }, []);

  const sendMessage = (conversationId: string, content: string) => {
    if (!content.trim() || !currentUserId) {
      return;
    }
    const messageId = crypto.randomUUID();

    const optimisticMessage: ChatMessage = {
      id: messageId,
      type: "TEXT",
      content,
      isDeleted: false,
      createdAt: new Date().toISOString(),
      conversationId: messageId,
      sender: {
        id: currentUserId,
        name: "You",
      },
      status: "sending",
    };

    dispatch(addOptimisticChatMessage(optimisticMessage));
    socket.emit(
      "sendMessage",
      {
        messageId,
        content: content.trim(),
        conversationId,
      },
      (response: SendMessageResponse) => {
        if (response.success && response.messageId) {
          dispatch(
            replaceOptimisticMessage({
              temporaryMessageId: messageId,
              realMessageId: response.messageId,
            }),
          );
        }
      },
    );
  };

  return {
    sendMessage,
  };
}
