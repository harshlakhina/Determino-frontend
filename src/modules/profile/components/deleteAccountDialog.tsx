import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";
import type { DeleteAccountDialogProps } from "../types";

function DeleteAccountDialog({ open, onClose }: DeleteAccountDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} cls="w-full max-w-md">
      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-error-50">
            <Icon
              icon="solar:trash-bin-trash-linear"
              className="text-2xl sm:text-3xl text-error-600"
            />
          </div>

          <h2 className="mt-3 sm:mt-4 text-lg font-bold text-text-primary">
            Delete your account?
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-5 text-text-secondary">
            Are you sure you want to delete your Determino account? This action
            is permanent and cannot be undone.
          </p>
        </div>

        {/* Warning */}
        <div className="mt-4 sm:mt-5 rounded-xl border border-error-100 bg-error-50 p-3 sm:p-4">
          <p className="text-sm font-semibold text-error-600">
            What happens when you delete your account?
          </p>

          <ul className="mt-3 space-y-2 text-xs leading-5 text-error-600/80">
            <li className="flex items-start gap-2">
              <Icon
                icon="solar:close-circle-linear"
                className="mt-0.5 shrink-0 text-base"
              />
              <span>
                Your profile and personal information will be deleted.
              </span>
            </li>

            <li className="flex items-start gap-2">
              <Icon
                icon="solar:close-circle-linear"
                className="mt-0.5 shrink-0 text-base"
              />
              <span>Your posts, comments, and activity will be removed.</span>
            </li>

            <li className="flex items-start gap-2">
              <Icon
                icon="solar:close-circle-linear"
                className="mt-0.5 shrink-0 text-base"
              />
              <span>You will lose access to your account permanently.</span>
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-5 sm:mt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-lg border border-border-default px-4 py-2.5 text-sm font-semibold text-text-secondary transition-colors hover:bg-background-secondary"
          >
            Cancel
          </button>

          <button
            type="button"
            className="flex w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-error-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-error-700"
          >
            <Icon icon="solar:trash-bin-trash-linear" className="text-base" />
            Delete account
          </button>
        </div>
      </div>
    </Dialog>
  );
}

export default DeleteAccountDialog;
