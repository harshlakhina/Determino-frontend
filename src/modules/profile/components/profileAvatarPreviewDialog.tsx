import { Icon } from "@iconify/react";

import type { ProfileAvatarPreviewDialogProps } from "../types";

function ProfileAvatarPreviewDialog({
  open,
  onClose,
  avatar,
  fullName,
  initials,
}: ProfileAvatarPreviewDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Profile Image */}
        <div className="relative overflow-hidden rounded-full shadow-2xl">
          {avatar ? (
            <img
              src={avatar}
              alt={fullName}
              className="h-[min(82vw,500px)] w-[min(82vw,500px)] object-cover"
            />
          ) : (
            <div className="flex h-[min(82vw,500px)] w-[min(82vw,500px)] items-center justify-center bg-primary-100 text-7xl font-bold text-primary-600">
              {initials}
            </div>
          )}
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile photo"
          className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/75 active:scale-95"
        >
          <Icon
            icon="solar:close-linear"
            className="text-xl"
          />
        </button>
      </div>
    </div>
  );
}

export default ProfileAvatarPreviewDialog