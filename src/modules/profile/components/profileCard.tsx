import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";

import type { ProfileHeaderProps } from "../types";
import ProfileAvatarUploader from "./profileAvatarUploader";

function ProfileCard({ onEditProfile, profile }: ProfileHeaderProps) {
  const { firstName, lastName, role, bio, avatar, exam } = profile.profile;

  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();

  const initials =
    `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();

  const memberSince = new Date(profile.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <section className="w-full rounded-[32px] border border-border-light bg-background-card px-5 py-6 shadow-[0_12px_35px_rgba(15,23,42,0.035)] sm:px-8 sm:py-8 lg:px-10">
      {/* Profile header */}
      <div className="flex items-start gap-4 sm:gap-6">
        {/* Avatar */}
        <div className="shrink-0">
          <ProfileAvatarUploader
            avatar={avatar}
            fullName={fullName}
            initials={initials}
          />
        </div>

        {/* Profile details */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="break-words text-xl font-bold leading-tight tracking-tight text-text-primary sm:text-2xl lg:text-[34px]">
                {fullName}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-sm font-medium text-text-secondary sm:text-base lg:text-lg">
                  {role === "CLEARED_CANDIDATE" ? "Qualified" : "Aspirant"}
                </span>

                {exam?.name && (
                  <>
                    <span className="hidden h-1 w-1 rounded-full bg-border-default sm:block" />

                    <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600 sm:text-sm">
                      {exam.name}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Edit button */}
            <button
              type="button"
              onClick={onEditProfile}
              aria-label="Edit profile"
              className="shrink-0 rounded-lg p-2 text-text-secondary transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              <Icon icon={ICONS.edit} className="text-xl" />
            </button>
          </div>

          {/* Bio */}
          <p className="mt-3 break-words text-sm leading-6 text-text-secondary sm:text-base sm:leading-7">
            {bio || "No bio added yet."}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-border-light sm:my-8" />

      {/* Profile metadata */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-10">
        {/* Member since */}
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
            <Icon icon={ICONS.calendar} className="text-xl" />
          </span>

          <p className="min-w-0 text-sm font-medium leading-6 text-text-primary sm:text-base">
            <span className="sm:hidden">Joined {memberSince}</span>
            <span className="hidden sm:inline">
              On Determino since {memberSince}
            </span>
          </p>
        </div>

        {/* Email */}
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
            <Icon icon={ICONS.mail} className="text-xl" />
          </span>

          <p
            title={profile.email}
            className="min-w-0 break-all text-sm font-medium leading-6 text-text-primary sm:text-base"
          >
            {profile.email}
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;
