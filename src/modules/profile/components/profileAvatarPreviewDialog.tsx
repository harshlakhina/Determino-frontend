import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { ProfileAvatarPreviewDialogProps } from "../types";

function ProfileAvatarPreviewDialog({
  open,
  onClose,
  avatar,
  fullName,
  initials,
  onChangePhoto,
}: ProfileAvatarPreviewDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-background-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background-secondary text-text-tertiary transition hover:text-text-primary"
          aria-label="Close"
        >
          <Icon icon="solar:close-linear" className="text-lg" />
        </button>

        {/* Header */}
        <div className="px-5 pt-5 text-center">
          <h2 className="text-lg font-bold text-text-primary">Profile Photo</h2>
        </div>

        {/* Photo */}
        <div className="flex justify-center px-5 py-5">
          <div className="rounded-full bg-primary-50 p-1.5 ring-1 ring-primary-100">
            {avatar ? (
              <img
                src={avatar}
                alt={fullName}
                className="h-52 w-52 rounded-full object-cover sm:h-56 sm:w-56"
              />
            ) : (
              <div className="flex h-52 w-52 items-center justify-center rounded-full bg-primary-100 text-5xl font-bold text-primary-600 sm:h-56 sm:w-56">
                {initials}
              </div>
            )}
          </div>
        </div>

        {/* User Info */}
        <div className="px-5 text-center">
          <h3 className="truncate text-lg font-bold text-text-primary">
            {fullName}
          </h3>

          <p className="mt-1 text-xs text-text-secondary">
            Your profile picture on Determino
          </p>
        </div>

        {/* Action */}
        <div className="px-5 pb-5 pt-4">
          <button
            type="button"
            onClick={onChangePhoto}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <Icon icon={ICONS.camera} className="text-base" />
            Change photo
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileAvatarPreviewDialog;
