import { useEffect } from "react";
import { FormProvider, useForm, useWatch, Watch } from "react-hook-form";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import RHFTextField from "@/common/form/rhfTextField";
import { socket } from "@/common/socket/socket";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import { addOptimisticChatMessage, updateChatMessageStatus } from "../slice";

import type { ChatFormValues, ChatInputProps, ChatMessage } from "../types";

function ChatInput({ conversationId }: ChatInputProps) {
  const dispatch = useAppDispatch();

  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);

  const methods = useForm<ChatFormValues>({
    defaultValues: {
      content: "",
    },
  });

const content=methods.watch("content")

  const onSubmit = (data: ChatFormValues) => {
    const content = data.content.trim();

    if (!conversationId || !content || !currentUserId) {
      return;
    }

    const messageId = crypto.randomUUID();

    // Create optimistic message
    const optimisticMessage: ChatMessage = {
      id: messageId,
      content,
      isDeleted: false,
      createdAt: new Date().toISOString(),
      sender: {
        id: currentUserId,
        name: "You",
      },
      status: "sending",
    };

    // Immediately show message in UI
    dispatch(addOptimisticChatMessage(optimisticMessage));

    // Send message to backend
    socket.emit(
      "sendMessage",
      {
        messageId,
        conversationId,
        content,
      },
      (response: { success: boolean; messageId?: string }) => {
        console.log("SEND MESSAGE ACK:", response);

        if (response.success) {
          dispatch(
            updateChatMessageStatus({
              messageId,
              status: "sent",
            }),
          );

          return;
        }
      },
    );

    // Clear input
    methods.reset();
  };

  const isDisabled = !content?.trim();

  useEffect(() => {
    const handleSendMessageError = (error: { messageId?: string }) => {
      console.log("SEND MESSAGE ERROR:", error);

      if (!error.messageId) {
        return;
      }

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
  }, [dispatch]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="z-10 shrink-0 border-t border-neutral-200 bg-white px-3 py-3 sm:px-5 sm:py-4 lg:px-8">
          <div className="flex w-full items-center gap-2">
            <div className="min-w-0 flex-1">
              <RHFTextField name="content" placeholder="Type a message..." />
            </div>

            <button
              type="submit"
              disabled={isDisabled}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-primary-500 text-white transition-colors hover:bg-primary-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-primary-500 disabled:active:scale-100 sm:h-[42px] sm:w-[42px]"
              aria-label="Send message"
            >
              <Icon
                icon={ICONS.send}
                className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
              />
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default ChatInput;
