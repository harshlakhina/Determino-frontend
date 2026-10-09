import { createPortal } from "react-dom";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import RHFTextField from "@/common/form/rhfTextField";
import LoadingButton from "@/common/components/loadingButton";

import type { EditProfileDialogProps } from "../types";

function EditProfileDialog({
  open,
  onClose,
  methods,
  onSubmit,
  isUpdateProfileLoading,
}: EditProfileDialogProps) {
  const { handleSubmit } = methods;

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999]">
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close edit profile dialog"
        onClick={onClose}
        disabled={isUpdateProfileLoading}
        className="absolute inset-0 hidden bg-black/40 sm:block"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
        className="
          relative flex h-full w-full flex-col overflow-hidden bg-white
          supports-[height:100dvh]:h-[100dvh]
          sm:mx-auto sm:my-[5dvh] sm:h-[90dvh] sm:max-h-[800px]
          sm:w-[calc(100%-2rem)] sm:max-w-xl sm:rounded-2xl
          sm:border sm:border-border-default sm:shadow-2xl
        "
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          {/* Header */}
          <div className="shrink-0 border-b border-border-light bg-white">
            <div className="flex items-center justify-between px-4 py-3 sm:px-5">
              <h2
                id="edit-profile-title"
                className="text-lg font-bold text-text-primary"
              >
                Edit profile
              </h2>

              <button
                type="button"
                onClick={onClose}
                disabled={isUpdateProfileLoading}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-background-secondary disabled:opacity-50"
              >
                <Icon icon={ICONS.cross} width={18} height={18} />
              </button>
            </div>
          </div>

          {/* Scrollable Form Fields */}
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
            <RHFTextField
              label="First name"
              name="firstName"
              placeholder="Enter your first name"
            />

            <RHFTextField
              label="Last name"
              name="lastName"
              placeholder="Enter your last name"
            />

            <RHFTextField
              label="Bio"
              name="bio"
              placeholder="Tell us a little about yourself"
              multiline
            />
          </div>

          {/* Always Visible Footer */}
          <footer
            className="
              relative z-20 flex shrink-0 items-center justify-between gap-3
              border-t border-border-default bg-white
              px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]
              sm:px-6 sm:py-3
            "
          >
            <button
              type="button"
              onClick={onClose}
              disabled={isUpdateProfileLoading}
              className="min-h-10 rounded-lg bg-background-secondary px-4 py-2 text-sm font-medium text-text-secondary transition hover:bg-background-tertiary disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <LoadingButton
              type="submit"
              loading={isUpdateProfileLoading}
              disabled={isUpdateProfileLoading}
              fullWidth={false}
              loadingText="Saving..."
              className="!h-10 !min-h-10 !shrink-0 !rounded-md !px-5 !text-sm !font-medium !shadow-none hover:!translate-y-0"
            >
              Save Changes
            </LoadingButton>
          </footer>
        </form>
      </div>
    </div>,
    document.body,
  );
}

export default EditProfileDialog;
