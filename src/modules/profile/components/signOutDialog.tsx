import Dialog from "@/common/components/dialog";
import { Icon } from "@iconify/react";
import type { SignOutDialogProps } from "../types";

function SignOutDialog({ open, onClose, onConfirm }: SignOutDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-sm">
      <div className="p-5">
        {/* Icon */}
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-error-50 text-error-600">
          <Icon icon="solar:logout-2-linear" className="text-xl" />
        </div>

        {/* Content */}
        <div className="mt-4">
          <h2 className="text-lg font-bold text-text-primary">Sign out?</h2>

          <p className="mt-1.5 text-sm leading-5 text-text-secondary">
            Are you sure you want to sign out of your Determino account?
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border-default px-4 py-2 text-sm font-semibold text-text-secondary transition hover:bg-background-secondary"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-error-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-error-700"
          >
            Sign out
          </button>
        </div>
      </div>
    </Dialog>
  );
}

export default SignOutDialog;
