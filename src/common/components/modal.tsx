import { Icon } from "@iconify/react";
import type { ModalProps } from "./types";
import { ICONS } from "../constants/icons";
import { STRINGS } from "../constants/string";

function Modal({
  open,
  title,
  description,
  confirmText = STRINGS.common.confirm,
  cancelText = STRINGS.common.cancel,
  confirmLoading = false,
  onConfirm,
  onCancel,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-[#16141f] p-6 shadow-xl">
        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500/20">
            <Icon
              icon={ICONS.timer}
              className="h-8 w-8 text-primary-400"
            />
          </div>
        </div>

        <h2 className="text-center text-xl font-semibold text-white">
          {title}
        </h2>

        <p className="mt-3 text-center text-sm text-gray-400">{description}</p>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-white/10 py-3 text-white transition hover:bg-white/5"
          >
            {cancelText}
          </button>

          <button
            type="button"
            disabled={confirmLoading}
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-primary-600 py-3 text-white transition hover:bg-primary-700 disabled:opacity-60"
          >
            {confirmLoading ? STRINGS.common.pleaseWait : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
