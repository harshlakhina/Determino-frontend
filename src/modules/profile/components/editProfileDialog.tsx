import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import Dialog from "@/common/components/dialog";
import RHFTextField from "@/common/form/rhfTextField";

import type { EditProfileDialogProps } from "../types";

function EditProfileDialog({
  open,
  onClose,
  methods,
  onSubmit,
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

        <div className="h-0.5 bg-gray-100" />

        <div className="flex justify-end gap-2 border-t border-border-light px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border-default px-4 py-2.5 text-sm font-semibold text-text-secondary transition hover:bg-background-secondary"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            Save changes
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export default EditProfileDialog;
