import { createPortal } from "react-dom";
import { STRINGS } from "@/common/constants/string";
import type { DialogProps } from "./types";

function Dialog({ open, onClose, children }: DialogProps) {
  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[99999]">
      {/* Overlay */}
      <button
        type="button"
        aria-label={STRINGS.common.closeDialog}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/40"
      />

      {/* Dialog */}
      <div className="relative flex min-h-dvh items-center justify-center p-0 sm:p-4">
        <div
          className="
            relative
            flex
            h-dvh
            w-full
            flex-col
            overflow-hidden
            bg-white
            shadow-2xl

            sm:h-auto
            sm:max-h-[90dvh]
            sm:max-w-2xl
            sm:rounded-2xl
          "
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default Dialog;
