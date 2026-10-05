import { Icon } from "@iconify/react";
import { useState } from "react";

import { ICONS } from "@/common/constants/icons";
import type { DiscoverCardProps } from "../types";

function DiscoverCard({ user }: DiscoverCardProps) {
  const [isRequested, setIsRequested] = useState(false);

  return (
    <article className="w-full rounded-2xl border border-primary-200 bg-background-card p-4 shadow-[0_3px_12px_rgba(87,70,223,0.03)] transition-all duration-200 hover:scale-[1.01] hover:border-primary-400 hover:shadow-[0_6px_18px_rgba(87,70,223,0.07)]">
      {/* User Info */}
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8174F2] to-[#5746DF] text-sm font-bold text-white">
            {user.initials}
          </div>

          {user.isOnline && (
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-success-500" />
          )}
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-base font-bold leading-5 text-text-primary">
            {user.name}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-600">
              {user.exam}
            </span>

            {user.isInGroup && (
              <span className="flex items-center gap-1 rounded-md bg-success-50 px-2 py-0.5 text-[10px] font-semibold text-success-600">
                <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
                In your group
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="mt-3 flex min-h-[62px] items-center rounded-r-lg border-l-[3px] border-primary-600 bg-background-secondary px-3 py-2">
        <p className="text-[13px] font-medium italic leading-[18px] text-text-secondary">
          "{user.quote}"
        </p>
      </div>

      {/* Focused Hours */}
      <div className="mt-3 border-b border-border-light pb-3">
        <div className="flex items-center gap-1.5">
          <Icon
            icon={ICONS.clockLinear}
            className="text-base text-primary-600"
          />

          <span className="text-xs font-medium text-text-secondary">
            {user.focusedHours} hours focused
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-light bg-background-card px-2 text-xs font-semibold text-text-secondary transition hover:bg-background-secondary"
        >
          <Icon icon="mdi:eye-outline" className="text-base" />
          Profile
        </button>

        <button
          type="button"
          onClick={() => setIsRequested((prev) => !prev)}
          className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition ${
            isRequested
              ? "border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
              : "bg-primary-600 text-white hover:bg-primary-700"
          }`}
        >
          <Icon
            icon={
              isRequested ? "mdi:clock-outline" : "mdi:account-plus-outline"
            }
            className="text-base"
          />

          {isRequested ? "Requested" : "Add PrepMate"}
        </button>
      </div>
    </article>
  );
}

export default DiscoverCard;
