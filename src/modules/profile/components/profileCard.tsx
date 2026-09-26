import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";

import type { ProfileHeaderProps } from "../types";
import ProfileAvatarUploader from "./profileAvatarUploader";

function ProfileCard({ onEditProfile, profile }: ProfileHeaderProps) {
  const { firstName, lastName, role, bio, avatar, exam } = profile.profile;

  const fullName = `${firstName} ${lastName}`.trim();

  const initials =
    `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();

  const memberSince = new Date(profile.createdAt).getFullYear();

  const formattedRole =
    role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

  return (
    <div className="rounded-3xl border border-border-default bg-background-card px-6 py-7 shadow-sm sm:px-8 sm:py-8">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
        {/* Avatar */}
        <ProfileAvatarUploader
          avatar={avatar}
          fullName={fullName}
          initials={initials}
        />

        {/* Profile Content */}
        <div className="min-w-0 flex-1">
          {/* Top section */}
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {fullName}
                </h1>

                {exam?.name && (
                  <span className="rounded-full border border-primary-100 bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-600">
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
              className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-primary-600 px-5 py-2.5 text-sm font-semibold text-primary-600 transition hover:bg-primary-50 sm:w-fit"
            >
              <Icon icon={ICONS.edit} className="text-base" />
              Edit profile
            </button>
          </div>

          {/* Bio */}
          {bio ? (
            <p className="mt-6 max-w-4xl text-sm leading-7 text-text-secondary sm:text-base">
              {bio}
            </p>
          ) : (
            <p className="mt-6 text-sm italic text-text-secondary">
              No bio added yet.
            </p>
          )}

          {/* Meta information */}
          <div className="mt-7 flex flex-col gap-3 border-t border-border-light pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
            <div className="flex items-center gap-2.5 text-sm text-text-secondary">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                <Icon icon={ICONS.calendar} className="text-base" />
              </span>

              <span>On Determino since {memberSince}</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-text-secondary">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                <Icon icon={ICONS.mail} className="text-base" />
              </span>

              <span className="break-all">{profile.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
