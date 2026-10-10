import { createPortal } from "react-dom";
import { Icon } from "@iconify/react";

import { STRINGS } from "@/common/constants/string";
import type { SignOutDialogProps } from "../types";

function SignOutDialog({ open, onClose, onConfirm }: SignOutDialogProps) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto p-4">
      {/* Overlay */}
      <button
        type="button"
        aria-label={STRINGS.common.closeDialog}
        onClick={onClose}
        className="fixed inset-0 bg-black/40"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-out-title"
        className="relative z-10 my-auto w-full max-w-sm rounded-2xl border border-border-default bg-white shadow-2xl"
      >
        <div className="p-5 sm:p-6">
          {/* Icon */}
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-error-50 text-error-600 sm:mx-0">
            <Icon icon="solar:logout-2-linear" className="text-xl" />
          </div>

          {/* Content */}
          <div className="mt-4 text-center sm:text-left">
            <h2
              id="sign-out-title"
              className="text-lg font-bold text-text-primary"
            >
              Sign out?
            </h2>

            <p className="mt-1.5 text-sm leading-5 text-text-secondary">
              Are you sure you want to sign out of your Determino account?
            </p>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg border border-border-default px-4 py-2.5 text-sm font-semibold text-text-secondary transition hover:bg-background-secondary sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              className="w-full rounded-lg bg-error-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-error-700 sm:w-auto"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default SignOutDialog;
