import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";

import type { ProfileHeaderProps } from "../types";
import ProfileAvatarUploader from "./profileAvatarUploader";

function ProfileCard({ onEditProfile, profile }: ProfileHeaderProps) {
  const { firstName, lastName, role, bio, avatar, exam } = profile.profile;

  const fullName = `${firstName} ${lastName}`.trim();

  const initials =
    `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();

  const memberSince = new Date(profile.createdAt).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedRole =
    role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

  return (
    <div className="rounded-3xl border border-border-default bg-background-card px-4 py-5 shadow-sm sm:px-8 sm:py-8">
      {/* Mobile: 2-col grid (avatar | details). sm and up: original flex layout */}
      <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 sm:flex sm:flex-col sm:items-stretch sm:gap-7 lg:flex-row lg:items-start">
        {/* Avatar */}
        <ProfileAvatarUploader
          avatar={avatar}
          fullName={fullName}
          initials={initials}
        />

        {/* `contents` on mobile so the children join the grid above */}
        <div className="contents sm:block sm:min-w-0 sm:flex-1">
          {/* Top section */}
          <div className="col-start-2 flex min-w-0 items-start justify-between gap-2 sm:flex-col sm:items-stretch sm:gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              {/* Name + exam badge: stacked on mobile, inline on sm+ */}
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {fullName}
                </h1>

                {exam?.name && (
                  <span className="rounded-full border border-primary-100 bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-600 sm:px-3 sm:py-1.5">
                    {exam.name}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm font-medium text-text-secondary sm:text-base">
                {formattedRole}
              </p>
            </div>

            <button
              type="button"
              onClick={onEditProfile}
              aria-label="Edit profile"
              className="w-fit shrink-0 p-1 text-sm font-semibold text-primary-600 sm:p-0"
            >
              <Icon icon={ICONS.edit} className="text-base" />
            </button>
          </div>

          {/* Bio */}
          {bio ? (
            <p className="col-start-2 max-w-4xl text-sm leading-6 text-text-secondary sm:mt-2 sm:text-base sm:leading-7">
              {bio}
            </p>
          ) : (
            <p className="col-start-2 text-sm italic text-text-secondary sm:mt-2">
              No bio added yet.
            </p>
          )}

          {/* Meta information */}
          <div className="col-span-2 mt-2 flex items-center gap-3 border-t border-border-light pt-4 sm:mt-7 sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:pt-5">
            {memberSince && (
              <div className="flex shrink-0 items-center gap-2 text-xs text-text-secondary sm:gap-2.5 sm:text-sm">
                <span className="flex h-6 w-6 items-center justify-center text-primary-500 sm:h-8 sm:w-8 sm:rounded-lg sm:bg-primary-50">
                  <Icon icon={ICONS.calendar} className="text-base" />
                </span>

                <span className="lg:hidden">Joined {memberSince}</span>
                <span className="hidden lg:inline">
                  On Determino since {memberSince}
                </span>
              </div>
            )}

            {/* Vertical divider (mobile only) */}
            <span className="h-6 w-px shrink-0 bg-border-light lg:hidden" />

            <div className="flex min-w-0 items-center gap-2 text-xs text-text-secondary sm:gap-2.5 sm:text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center text-primary-500 sm:h-8 sm:w-8 sm:rounded-lg sm:bg-primary-50">
                <Icon icon={ICONS.mail} className="text-base" />
              </span>

              <span className="truncate sm:overflow-visible sm:whitespace-normal sm:break-all">
                {profile.email}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
