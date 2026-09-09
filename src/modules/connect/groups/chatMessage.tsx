import { useState } from "react";
import { Icon } from "@iconify/react";

import { useAppDispatch } from "@/common/hooks/reduxHooks";
import type { ChatMessageProps } from "../types";
import { optimisticDeleteChatMessage } from "../slice";
import { socket } from "@/common/socket/socket";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ChatMessage({ message, isOwn, conversationId }: ChatMessageProps) {
  const dispatch = useAppDispatch();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const initials = getInitials(message.sender.name);

  const messageContent = message.isDeleted
    ? "This message was deleted"
    : message.content;

  const handleDeleteMessage = () => {
    if (message.deleteStatus === "deleting") return;
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = () => {
    if (!conversationId || message.deleteStatus === "deleting") return;

    setShowDeleteDialog(false);

    dispatch(optimisticDeleteChatMessage(message.id));

    socket.emit("deleteMessage", {
      messageId: message.id,
      conversationId,
    });
  };

  /* =========================
     OWN MESSAGE
  ========================= */
  if (isOwn) {
    return (
      <>
        <div className="flex w-full justify-end">
          <div className="group max-w-[75%] sm:max-w-[60%]">
            <div
              className={`
                inline-flex items-end gap-1.5
                rounded-full
                bg-[#5146e5]
                px-3 py-1.5
                text-white
                shadow-sm
                ${message.isDeleted ? "opacity-70" : ""}
              `}
            >
              <p
                className={`
                  whitespace-pre-wrap break-words
                  text-[11px] leading-[15px]
                  sm:text-[12px] sm:leading-[16px]
                  ${message.isDeleted ? "italic text-white/60" : ""}
                `}
              >
                {messageContent}
              </p>

              {/* Time */}
              <span className="shrink-0 text-[8px] leading-3 text-white/55">
                {time}
              </span>

              {/* Status */}
              {message.status === "sending" && (
                <span className="shrink-0 text-[8px] text-white/55">
                  Sending...
                </span>
              )}

              {message.status === "sent" && (
                <Icon
                  icon="mdi:check-all"
                  className="h-3 w-3 shrink-0 text-white/65"
                />
              )}

              {message.status === "failed" && (
                <span className="shrink-0 text-[8px] text-red-200">Failed</span>
              )}
            </div>

            {/* Delete */}
            {!message.isDeleted && message.status === "sent" && (
              <button
                type="button"
                onClick={handleDeleteMessage}
                disabled={message.deleteStatus === "deleting"}
                className="
                  mt-0.5 ml-auto flex items-center gap-1
                  text-[8px] text-gray-400
                  transition hover:text-red-500
                  sm:opacity-0 sm:group-hover:opacity-100
                "
              >
                <Icon icon="mdi:trash-can-outline" className="h-3 w-3" />

                {message.deleteStatus === "deleting" ? "Deleting..." : "Delete"}
              </button>
            )}
          </div>
        </div>

        {showDeleteDialog && (
          <DeleteMessageDialog
            onCancel={() => setShowDeleteDialog(false)}
            onConfirm={handleConfirmDelete}
          />
        )}
      </>
    );
  }

  /* =========================
     OTHER USER MESSAGE
  ========================= */
  return (
    <div className="flex w-full items-end gap-1.5">
      {/* Avatar */}
      <div
        className="
          flex h-6 w-6 shrink-0
          items-center justify-center
          rounded-full
          bg-gray-200
          text-[8px] font-semibold
          text-gray-600
          sm:h-7 sm:w-7
        "
      >
        {initials}
      </div>

      <div className="min-w-0 max-w-[75%] sm:max-w-[60%]">
        {/* Sender */}
        <p className="mb-0.5 px-1 text-[8px] font-semibold leading-3 text-[#5146e5]">
          {message.sender.name}
        </p>

        {/* Chip */}
        <div
          className={`
            inline-flex items-end gap-1.5
            rounded-full
            border border-gray-100
            bg-white
            px-3 py-1.5
            shadow-[0_1px_4px_rgba(0,0,0,0.04)]
            ${message.isDeleted ? "opacity-70" : ""}
          `}
        >
          <p
            className={`
              whitespace-pre-wrap break-words
              text-[11px] leading-[15px]
              sm:text-[12px] sm:leading-[16px]
              ${message.isDeleted ? "italic text-gray-400" : "text-gray-800"}
            `}
          >
            {messageContent}
          </p>

          <span className="shrink-0 text-[8px] leading-3 text-gray-400">
            {time}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================
   DELETE DIALOG
========================= */

function DeleteMessageDialog({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-[2px]">
      <div className="w-full max-w-xs rounded-xl bg-white p-4 shadow-2xl">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
          <Icon icon="mdi:trash-can-outline" className="h-4 w-4 text-red-500" />
        </div>

        <h2 className="mt-3 text-sm font-semibold text-gray-900">
          Delete message?
        </h2>

        <p className="mt-1 text-xs leading-4 text-gray-500">
          Are you sure you want to delete this message?
        </p>

        <div className="mt-4 flex justify-end gap-1.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-500 px-3 py-2 text-xs font-medium text-white transition hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
