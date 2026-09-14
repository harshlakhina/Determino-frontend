import { useEffect, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Icon } from "@iconify/react";

import RHFTextField from "@/common/form/rhfTextField";
import { socket } from "@/common/socket/socket";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import {
  addOptimisticChatMessage,
  replaceOptimisticMessage,
  updateChatMessageStatus,
} from "../slice";

import type {
  ChatFormValues,
  ChatInputProps,
  ChatMessage,
  SendMessageErrorPayload,
  SendMessageResponse,
} from "../types";

function ChatInput({ conversationId }: ChatInputProps) {
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isTypingRef = useRef(false);

  const dispatch = useAppDispatch();

  const currentUserId = useAppSelector((state) => state.auth.user?.user.id);

  const methods = useForm<ChatFormValues>({
    defaultValues: {
      content: "",
    },
  });

  const content = methods.watch("content");

  const isDisabled = !content?.trim();

  // Send error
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
  }, [dispatch]);

  // Stop typing
  const stopTyping = () => {
    if (!conversationId || !isTypingRef.current) {
      return;
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }

    isTypingRef.current = false;

    socket.emit("stopTyping", {
      conversationId,
    });
  };

  // Typing
  const handleTyping = (value: string) => {
    if (!conversationId) return;

    const hasContent = value.trim().length > 0;

    if (!hasContent) {
      stopTyping();
      return;
    }

    if (!isTypingRef.current) {
      isTypingRef.current = true;

      socket.emit("typing", {
        conversationId,
      });
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      stopTyping();
    }, 1000);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      stopTyping();
    };
  }, []);

  // Submit
  const onSubmit = (data: ChatFormValues) => {
    const messageContent = data.content.trim();

    if (!conversationId || !messageContent || !currentUserId) {
      return;
    }

    stopTyping();

    const messageId = crypto.randomUUID();

    const optimisticMessage: ChatMessage = {
      id: messageId,
      type: "TEXT",
      content: messageContent,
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
        conversationId,
        content: messageContent,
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

    methods.reset();
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="w-full shrink-0"
      >
        <div className="w-full border-t border-gray-200 bg-white px-2.5 py-2 sm:px-4 sm:py-2.5">
          <div className="flex w-full items-center gap-1.5">
            {/* Attachment */}
            <button
              type="button"
              aria-label="Attach file"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 sm:flex"
            >
              <Icon icon="mdi:paperclip" className="h-4 w-4" />
            </button>

            {/* Input */}
            <div className="min-w-0 flex-1">
              <RHFTextField
                name="content"
                placeholder="Message this group..."
                onChange={(event) => handleTyping(event.target.value)}
                className="!rounded-full"
              />
            </div>

            {/* Send */}
            <button
              type="submit"
              disabled={isDisabled}
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5146e5] text-white transition hover:bg-[#463bd1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
            >
              <Icon icon="mdi:send" className="h-[15px] w-[15px]" />
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default ChatInput;
