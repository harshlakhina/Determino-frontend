import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import Dialog from "@/common/components/dialog";
import RHFTextField from "@/common/form/rhfTextField";

import type { EditProfileDialogProps } from "../types";
import LoadingButton from "@/common/components/loadingButton";

function EditProfileDialog({
  open,
  onClose,
  methods,
  onSubmit,
  isUpdateProfileLoading,
}: EditProfileDialogProps) {
  const { handleSubmit } = methods;

  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-xl">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-3 border-b border-border-light">
          <div className="flex items-center justify-between px-4 pt-3">
            <h2 className="text-lg font-bold text-text-primary">
              Edit profile
            </h2>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
            >
              <Icon icon={ICONS.cross} width={18} height={18} />
            </button>
          </div>

          <div className="h-0.5 bg-gray-100" />
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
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

        <footer className="flex h-[58px] shrink-0 items-center justify-between gap-2 border-t border-border-default bg-white px-6">
          <button
            type="button"
            onClick={onClose}
            disabled={isUpdateProfileLoading}
            className="rounded-lg px-4 py-2 text-[14px] font-medium text-text-secondary transition bg-background-secondary hover:bg-background-tertiary disabled:opacity-50"
          >
            Cancel
          </button>

          <LoadingButton
            type="submit"
            loading={isUpdateProfileLoading}
            disabled={isUpdateProfileLoading}
            fullWidth={false}
            loadingText="Saving..."
            className="!h-9 !min-h-0 !rounded-md !px-5 !text-sm !font-medium !shadow-none hover:!translate-y-0"
          >
            Save Changes
          </LoadingButton>
        </footer>
      </form>
    </Dialog>
  );
}

export default EditProfileDialog;
