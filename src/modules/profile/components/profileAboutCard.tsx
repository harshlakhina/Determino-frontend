import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { ProfileData } from "../types";

type ProfileAboutCardProps = {
  profileData: ProfileData;
};

function ProfileAboutCard({ profileData }: ProfileAboutCardProps) {
  const { profile, email, createdAt } = profileData;

  const memberSince = new Date(createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const roleLabel = profile.role
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-5">
      {/* Header */}
      <div>
        <h2 className="text-base font-bold text-text-primary">About</h2>

        <p className="mt-1 text-xs text-text-secondary">
          A little more about this profile
        </p>
      </div>

      {/* Bio */}
      {profile.bio && (
        <div className="mt-5 rounded-xl bg-background-secondary p-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50">
              <Icon
                icon="solar:user-id-linear"
                className="text-lg text-primary-600"
              />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-text-secondary">Bio</p>

              <p className="mt-1 text-sm leading-5 text-text-primary">
                {profile.bio}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Details */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Role */}
        {profile.role && (
          <div className="flex items-center gap-3 rounded-xl border border-border-default p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50">
              <Icon
                icon="solar:user-circle-linear"
                className="text-lg text-primary-600"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">
                Role
              </p>

              <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                {roleLabel}
              </p>
            </div>
          </div>
        )}

        {/* Target Exam */}
        {profile.exam?.name && (
          <div className="flex items-center gap-3 rounded-xl border border-border-default p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50">
              <Icon
                icon="solar:medal-ribbons-star-linear"
                className="text-lg text-primary-600"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">
                Target Exam
              </p>

              <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                {profile.exam.name}
              </p>
            </div>
          </div>
        )}

        {/* Email */}
        {email && (
          <div className="flex items-center gap-3 rounded-xl border border-border-default p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50">
              <Icon
                icon="solar:letter-linear"
                className="text-lg text-primary-600"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">
                Email
              </p>

              <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                {email}
              </p>
            </div>
          </div>
        )}

        {/* Member Since */}
        {createdAt && (
          <div className="flex items-center gap-3 rounded-xl border border-border-default p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50">
              <Icon
                icon={ICONS.calendar}
                className="text-lg text-primary-600"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">
                Member Since
              </p>

              <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                {memberSince}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileAboutCard;
