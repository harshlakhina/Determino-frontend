import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import type { PrepMatesCardProps } from "../types";
import { ICONS } from "@/common/constants/icons";

function PrepMatesCard({ prepMates, onViewAll }: PrepMatesCardProps) {
  const navigate = useNavigate();

  // Show only first 2 as detailed cards
  const visiblePrepMates = prepMates.slice(0, 2);

  // Show next 4 users as circles
  const visibleAvatars = prepMates.slice(2, 6);

  // Remaining users after 2 cards + 4 circles
  const remainingCount = Math.max(prepMates.length - 6, 0);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-bold text-text-primary">
            Your PrepMates
          </h2>

          <p className="mt-1 text-xs text-text-secondary">
            People you're preparing alongside.
          </p>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-600">
          {prepMates.length}
        </span>
      </div>

      {/* PrepMates */}
      <div className="mt-4">
        {prepMates.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center rounded-xl bg-background-main px-4 py-7 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
              <Icon icon={ICONS.usersGroupDuotone} width={30} height={30} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-text-primary">
              Your PrepMate journey starts here!
            </h3>

            <p className="mt-2 max-w-[240px] text-xs leading-5 text-text-secondary">
              You haven't connected with anyone yet. Find people with similar
              goals and prepare together!
            </p>
          </div>
        ) : (
          <>
            {/* First 2 PrepMates */}
            {visiblePrepMates.map((mate) => (
              <div
                key={mate.connectionId}
                className="flex items-center gap-3 border-b border-border-light py-3 last:border-b-0"
              >
                {/* Avatar */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-50 text-xs font-bold text-primary-600">
                  {mate.user.avatar ? (
                    <img
                      src={mate.user.avatar}
                      alt={mate.user.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getInitials(mate.user.name)
                  )}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-text-primary">
                    {mate.user.name}
                  </p>

                  <p className="mt-0.5 text-xs text-text-secondary">PrepMate</p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/profile/${mate.user.id}`)}
                  className="shrink-0 text-[12px] font-semibold text-primary-600 transition hover:text-primary-700"
                >
                  View profile
                </button>
              </div>
            ))}

            {/* Remaining PrepMates */}
            {(visibleAvatars.length > 0 || remainingCount > 0) && (
              <div className="mt-4 flex items-center justify-between">
                {/* Additional Users */}
                <div className="flex items-center">
                  {visibleAvatars.map((mate) => (
                    <div
                      key={mate.connectionId}
                      className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-primary-50 text-[11px] font-bold text-primary-600 first:ml-0"
                    >
                      {mate.user.avatar ? (
                        <img
                          src={mate.user.avatar}
                          alt={mate.user.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        getInitials(mate.user.name)
                      )}
                    </div>
                  ))}

                  {/* Remaining Count */}
                  {remainingCount > 0 && (
                    <button
                      type="button"
                      onClick={onViewAll}
                      aria-label={`View ${remainingCount} more PrepMate${
                        remainingCount > 1 ? "s" : ""
                      }`}
                      className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-primary-50 text-[11px] font-bold text-primary-600 transition hover:bg-primary-100"
                    >
                      +{remainingCount}
                    </button>
                  )}
                </div>

                {/* View All */}
                <button
                  type="button"
                  onClick={onViewAll}
                  className="text-xs font-semibold text-primary-600 transition hover:text-primary-700"
                >
                  View all
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default PrepMatesCard;
