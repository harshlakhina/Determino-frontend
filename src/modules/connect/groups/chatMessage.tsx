import { useState } from "react";
import { Icon } from "@iconify/react";

import { useAppDispatch } from "@/common/hooks/reduxHooks";
import type { ChatMessageProps, DeleteMessageDialogProps } from "../types";
import { optimisticDeleteChatMessage } from "../slice";
import { socket } from "@/common/socket/socket";
import { ICONS } from "@/common/constants/icons";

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
    if (!conversationId || message.deleteStatus === "deleting") {
      return;
    }

    setShowDeleteDialog(false);

    dispatch(optimisticDeleteChatMessage(message.id));

    socket.emit("deleteMessage", {
      messageId: message.id,
      conversationId,
    });
  };

  /*
   * ============================================================
   * OWN MESSAGE
   * ============================================================
   */

  if (message.type === "SYSTEM") {
    return (
      <>
        <div className="flex w-full items-center gap-3 py-3">
          {message.systemEventType === "USER_JOINED" && (
            <div className="mx-auto flex w-fit items-center gap-1.5 rounded-full border border-gray-200 bg-gray-100/60  px-3.5 py-1">
              <Icon
                icon={ICONS.userCheck}
                className="h-[15px] w-[15px] shrink-0 text-gray-400"
              />

              <span className="text-[12px] leading-4">
                <span className="font-semibold text-gray-500">
                  {isOwn ? "You" : message.sender.name}
                </span>
                <span className="ml-1 font-normal text-gray-400">
                  joined the group
                </span>
              </span>
            </div>
          )}

          {message.systemEventType === "USER_LEFT" && (
            <div className="mx-auto flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-gray-100/60  px-3.5 py-1">
              <Icon
                icon={ICONS.userMinus}
                className="h-[15px] w-[15px] shrink-0 text-gray-400"
              />

              <span className="text-[12px] leading-4">
                <span className="font-semibold text-gray-500">
                  {isOwn ? "You" : message.sender.name}
                </span>

                <span className="ml-1 font-normal text-gray-400">
                  left the group
                </span>
              </span>
            </div>
          )}
        </div>
      </>
    );
  }

  if (isOwn) {
    return (
      <>
        <div
          className="flex w-full justify-end"
          style={{ fontFamily: 'sans-serif, "Open Sans"' }}
        >
          <div className="group flex w-fit min-w-0 max-w-[75%] flex-col items-end sm:max-w-[60%]">
            {/* Message row + Delete button on left */}
            <div className="flex w-full min-w-0 items-center justify-end">
              {/* Delete button - left side of message */}
              {!message.isDeleted && (
                <button
                  type="button"
                  onClick={handleDeleteMessage}
                  disabled={message.deleteStatus === "deleting"}
                  aria-label="Delete message"
                  title="Delete message"
                  className="flex shrink-0 items-center justify-center rounded-full p-1.5 text-gray-400 opacity-0 transition-all duration-200 hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Icon icon="mdi:trash-can-outline" className="h-4 w-4" />
                </button>
              )}

              {/* Message bubble - unchanged */}
              <div
                className={`flex w-fit min-w-0 max-w-full items-end gap-1.5 rounded-[52px_16px_52px_52px] bg-primary-600 px-3 py-2 text-white shadow-sm ${
                  message.isDeleted ? "opacity-70" : ""
                }`}
              >
                <p
                  className={`m-0 min-w-0 whitespace-pre-wrap break-words text-[13px] leading-[18px] sm:text-[14px] sm:leading-[19px] ${
                    message.isDeleted ? "italic text-white/60" : "text-white"
                  }`}
                >
                  {messageContent}
                </p>

                {message.status === "sending" && (
                  <span className="shrink-0 text-[8px] leading-3 text-white/55">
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
                  <span className="shrink-0 text-[8px] leading-3 text-red-200">
                    Failed
                  </span>
                )}
              </div>
            </div>

            {/* Timestamp - unchanged */}
            <div className="mt-0.5 flex items-center gap-2">
              <span className="text-[10px] leading-3 text-text-secondary">
                {time}
              </span>
            </div>
          </div>
        </div>

        {/* Delete Dialog - unchanged */}
        {showDeleteDialog && (
          <DeleteMessageDialog
            onCancel={() => setShowDeleteDialog(false)}
            onConfirm={handleConfirmDelete}
          />
        )}
      </>
    );
  }

  /*
   * ============================================================
   * INCOMING MESSAGE
   * ============================================================
   */

  return (
    <div
      className="flex w-full items-start gap-1.5"
      style={{ fontFamily: 'sans-serif, "Open Sans"' }}
    >
      {/* Avatar */}
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 font-bold text-[8px] text-gray-600 sm:h-7 sm:w-7">
        {initials}
      </div>

      {/* Content-based message column */}
      <div className="flex w-fit min-w-0 max-w-[75%] flex-col gap-1 sm:max-w-[60%]">
        {/* Sender */}
        <p className="m-0 mb-0.5 px-1 text-[12px] font-semibold leading-3 text-primary-800">
          {message.sender.name}
        </p>

        {/* Message bubble */}
        <div
          className={`w-fit max-w-full rounded-2xl border border-neutral-300 bg-white px-3 py-0.5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] ${
            message.isDeleted ? "opacity-70" : ""
          }`}
        >
          <p
            className={`m-0 whitespace-pre-wrap break-words text-[13px] leading-[18px] py-2 sm:text-[14px] sm:leading-[19px] ${
              message.isDeleted ? "italic text-gray-400" : "text-gray-800"
            }`}
          >
            {messageContent}
          </p>
        </div>

        {/* Time */}
        <span className="px-1 text-[10px] leading-3 text-text-secondary">
          {time}
        </span>
      </div>
    </div>
  );
}

/*
 * ============================================================
 * DELETE MESSAGE DIALOG
 * ============================================================
 */

function DeleteMessageDialog({
  onCancel,
  onConfirm,
}: DeleteMessageDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-[2px]"
      style={{ fontFamily: 'sans-serif, "Open Sans"' }}
    >
      <div className="w-full max-w-xs rounded-xl bg-white p-4 shadow-2xl">
        {/* Icon */}
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
          <Icon icon="mdi:trash-can-outline" className="h-4 w-4 text-red-500" />
        </div>

        {/* Title */}
        <h2 className="mt-3 text-sm font-semibold text-gray-900">
          Delete message?
        </h2>

        {/* Description */}
        <p className="mt-1 text-xs leading-4 text-gray-500">
          Are you sure you want to delete this message?
        </p>

        {/* Buttons */}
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
