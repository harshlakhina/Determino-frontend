import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { ProfileData } from "../types";

type ProfileAboutCardProps = {
  profileData: ProfileData;
};

function ProfileAboutCard({ profileData }: ProfileAboutCardProps) {
  const { profile, email, createdAt } = profileData;

  const memberSince = new Date(createdAt).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const roleLabel = profile.role
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      <h2 className="text-base font-bold text-text-primary">About</h2>

      <div className="mt-4 space-y-4">
        <div className="flex min-w-0 items-center gap-3">
          <Icon
            icon={ICONS.location}
            className="shrink-0 text-base text-primary-600"
          />

          <span className="min-w-0 text-sm text-text-secondary">
            Sri Ganganagar, Rajasthan
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <Icon
            icon="solar:medal-ribbons-star-linear"
            className="shrink-0 text-base text-primary-600"
          />

          <span className="min-w-0 text-sm text-text-secondary">
            Target: SSC CGL 2026
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <Icon
            icon={ICONS.calendar}
            className="shrink-0 text-base text-primary-600"
          />

          <span className="min-w-0 text-sm text-text-secondary">
            Member since: {memberSince}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProfileAboutCard;
