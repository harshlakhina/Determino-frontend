import { useState } from "react";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";

import PublicProfileAvatarPreviewDialog from "./publicProfileAvatarPreviewDialog";
import type { PublicProfileCardProps } from "../types";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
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

  const fullName = `${firstName} ${lastName}`.trim();

  const initials =
    `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();

  const formattedRole = role
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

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
      <div className="rounded-3xl border border-border-default bg-background-card px-6 py-7 shadow-sm sm:px-8 sm:py-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
          {/* Avatar */}
          <button
            type="button"
            disabled={!avatar}
            onClick={() => avatar && setShowAvatarPreview(true)}
            className="group relative mx-auto shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 lg:mx-0"
            aria-label={
              avatar
                ? `View ${fullName}'s profile photo`
                : `${fullName}'s profile photo`
            }
          >
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-primary-50 bg-primary-100 text-2xl font-bold text-primary-600 shadow-sm">
              {avatar ? (
                <img
                  src={avatar}
                  alt={fullName}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                initials
              )}
            </div>

            {avatar && (
              <div className="absolute inset-1 flex items-center justify-center rounded-full bg-black/0 transition-all duration-200 group-hover:bg-black/25">
                <Icon
                  icon={ICONS.gallery}
                  className="text-xl text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </div>
            )}
          </button>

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

              {/* Connection */}
              <div className="shrink-0">
                {isStatus ? (
                  <div
                    className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold ${
                      connection.status === "ACCEPTED"
                        ? "bg-success-50 text-success-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    <Icon icon={button.icon} className="text-base" />
                    {button.label}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleConnectionAction}
                    disabled={
                      isLoading ||
                      isSendingPrepMateRequest ||
                      isAcceptingPrepMate
                    }
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Icon icon={button.icon} className="text-base" />

                    {isSendingPrepMateRequest
                      ? "Sending..."
                      : isAcceptingPrepMate
                        ? "Accepting..."
                        : button.label}
                  </button>
                )}
              </div>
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
            </div>
          </div>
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
