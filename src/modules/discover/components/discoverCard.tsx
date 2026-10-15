import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { DiscoverCardProps } from "../types";
import { useNavigate } from "react-router-dom";

function DiscoverCard({
  data,
  onAcceptConnection,
  onSendConnection,
  isStatusLoading,
  isSendLoading,
}: DiscoverCardProps) {
  const navigate = useNavigate();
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
      label: "Accept PrepaMate",
      icon: "mdi:check-circle-outline",
      type: "action",
    },
    ACCEPTED: {
      label: "PrepMate",
      icon: "mdi:check-circle-outline",
      type: "status",
    },
  } as const;

  const handleConnectionAction = () => {
    if (data.connection.status === "PENDING_RECEIVED") {
      const connectionId = data.connection.connectionId;

      if (!connectionId) return;

      onAcceptConnection(connectionId);
    }

    if (data.connection.status === "NONE") {
      const receiverId = data.user.id;

      if (!receiverId) return;

      onSendConnection(receiverId);
    }
  };

  const button = connectionButton[data.connection.status];

  const focusedHours = Math.floor(data.totalFocusedMinutes / 60);
  const focusedMinutes = data.totalFocusedMinutes % 60;

  const isStatus = button.type === "status";

  return (
    <article className="w-full rounded-2xl border border-primary-200 bg-background-card p-4 shadow-[0_3px_12px_rgba(87,70,223,0.03)] transition-all duration-200 hover:scale-[1.01] hover:border-primary-400 hover:shadow-[0_6px_18px_rgba(87,70,223,0.07)]">
      {/* User Info */}
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          {data.profile.avatar ? (
            <img
              src={data.profile.avatar}
              alt={data.profile.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8174F2] to-[#5746DF] text-sm font-bold text-white">
              {data.profile.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-base font-bold leading-5 text-text-primary">
            {data.profile.name}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-600">
              {data.exam.name}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-h-[48px] w-full min-w-0 items-start rounded-r-lg border-l-[3px] border-primary-600 bg-background-secondary px-3 py-2">
        <p className="line-clamp-2 min-w-0 break-words text-[13px] font-medium italic leading-[18px] text-text-secondary">
          "{data.profile.bio || "No bio yet"}"
        </p>
      </div>
      
      {/* Focused Time */}
      <div className="mt-3 border-b border-border-light pb-3">
        <div className="flex items-center gap-1.5">
          <Icon
            icon={ICONS.clockLinear}
            className="text-base text-primary-600"
          />

          <span className="text-xs font-medium text-text-secondary">
            {focusedHours}h {focusedMinutes}m focused
          </span>
        </div>
      </div>
      {/* Actions */}
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => navigate(`/profile/${data.user.id}`)}
          className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-light bg-background-card px-2 text-xs font-semibold text-text-secondary transition hover:bg-background-secondary"
        >
          <Icon icon="mdi:eye-outline" className="text-base" />
          Profile
        </button>

        {isStatus ? (
          <div
            className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold ${
              data.connection.status === "ACCEPTED"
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
            disabled={isStatusLoading || isSendLoading}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary-600 px-2 text-xs font-semibold text-white transition hover:bg-primary-700"
          >
            <Icon icon={button.icon} className="text-base" />
            {button.label}
          </button>
        )}
      </div>
    </article>
  );
}

export default DiscoverCard;
