import { useState } from "react";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import PublicProfileAvatarPreviewDialog from "./publicProfileAvatarPreviewDialog";
import type { PublicProfileCardProps } from "../types";
import { acceptConnectionRequest } from "../slice";

function PublicProfileCard({
  publicProfile,
  isLoading = false,
  onAddPrepMate,
}: PublicProfileCardProps) {
  const dispatch = useAppDispatch();
  const [showAvatarPreview, setShowAvatarPreview] = useState(false);

  const { profile, connection, createdAt } = publicProfile;
  const { firstName, lastName, role, bio, avatar, exam } = profile;

  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();

  const initials =
    `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();

  const memberSince = new Date(createdAt).getFullYear();

  const isSendingPrepMateRequest =
    useAppSelector(
      (state) => state.profile.sendConnectionRequestLoading[publicProfile.id],
    ) ?? false;

  const isAcceptingPrepMate =
    useAppSelector(
      (state) => state.profile.acceptConnectionLoading[connection.connectionId],
    ) ?? false;

  const connectionButton = {
    NONE: {
      label: "Add as PrepMate",
      icon: "mdi:account-plus-outline",
      type: "action",
    },
    PENDING_SENT: {
      label: "Request Sent",
      icon: "mdi:clock-outline",
      type: "status",
    },
    PENDING_RECEIVED: {
      label: "Accept PrepMate",
      icon: "mdi:check-circle-outline",
      type: "action",
    },
    ACCEPTED: {
      label: "PrepMate",
      icon: "mdi:check-circle-outline",
      type: "status",
    },
  } as const;

  const button =
    connectionButton[connection.status as keyof typeof connectionButton] ??
    connectionButton.NONE;

  const isStatus = button.type === "status";

  const handleConnectionAction = () => {
    switch (connection.status) {
      case "NONE":
        onAddPrepMate?.();
        break;
      case "PENDING_RECEIVED":
        dispatch(acceptConnectionRequest(connection.connectionId));
        break;
      default:
        break;
    }
  };

  return (
    <>
      <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-border-default bg-background-card p-4 shadow-sm sm:p-6 lg:p-8">
        {/* Profile Header */}
        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <div className="flex min-w-0 items-start gap-4 sm:contents">
            {/* Avatar */}
            <button
              type="button"
              disabled={!avatar}
              onClick={() => avatar && setShowAvatarPreview(true)}
              className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-primary-50 text-xl font-bold text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
              aria-label={
                avatar
                  ? `View ${fullName}'s profile photo`
                  : `${fullName}'s profile photo`
              }
            >
              {avatar ? (
                <>
                  <img
                    src={avatar}
                    alt={fullName}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                    <Icon
                      icon={ICONS.gallery}
                      className="text-xl text-white opacity-0 group-hover:opacity-100"
                    />
                  </span>
                </>
              ) : (
                initials
              )}
            </button>

            {/* Name and basic information */}
            <div className="min-w-0 flex-1 sm:pt-1">
              <h1 className="break-words text-lg font-bold leading-tight tracking-tight text-text-primary sm:text-2xl lg:text-[34px]">
                {fullName}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
                <span className="text-sm font-medium text-text-secondary">
                  {role === "CLEARED_CANDIDATE" ? "Qualified" : "Aspirant"}
                </span>

                {exam?.name && (
                  <span className="max-w-full break-words rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
                    {exam.name}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Connection action */}
          <div className="w-full sm:w-auto sm:shrink-0">
            {isStatus ? (
              <div
                className={`inline-flex h-10 max-w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold ${
                  connection.status === "ACCEPTED"
                    ? "bg-success-50 text-success-600"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                <Icon icon={button.icon} className="shrink-0 text-base" />
                <span>{button.label}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConnectionAction}
                disabled={
                  isLoading || isSendingPrepMateRequest || isAcceptingPrepMate
                }
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Icon icon={button.icon} className="shrink-0 text-base" />
                <span>
                  {isSendingPrepMateRequest
                    ? "Sending..."
                    : isAcceptingPrepMate
                      ? "Accepting..."
                      : button.label}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-5 sm:mt-6">
          {bio ? (
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-text-secondary sm:text-base sm:leading-7">
              {bio}
            </p>
          ) : (
            <p className="text-sm italic text-text-secondary sm:text-base">
              No bio added yet.
            </p>
          )}
        </div>

        {/* Membership details */}
        <div className="my-5 border-t border-border-light sm:my-6" />

        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-500 sm:h-11 sm:w-11">
            <Icon icon={ICONS.calendar} className="text-xl" />
          </span>

          <p className="min-w-0 break-words text-sm font-medium leading-6 text-text-primary sm:text-base">
            <span className="sm:hidden">Joined {memberSince}</span>
            <span className="hidden sm:inline">
              On Determino since {memberSince}
            </span>
          </p>
        </div>
      </div>

      <PublicProfileAvatarPreviewDialog
        open={showAvatarPreview}
        onClose={() => setShowAvatarPreview(false)}
        avatar={avatar}
        fullName={fullName}
        initials={initials}
      />
    </>
  );
}

export default PublicProfileCard;
