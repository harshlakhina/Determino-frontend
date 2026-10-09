import { Icon } from "@iconify/react";
import type { ProfileNetworkCardProps, RowProps } from "../types";

function NetworkRow({ icon, title, subtitle, count, onClick }: RowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-border-default bg-background-card p-3 text-left transition hover:bg-background-secondary"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50">
        <Icon icon={icon} className="text-xl text-primary-600" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-text-primary">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-xs text-text-secondary">
          {subtitle}
        </span>
      </span>

      <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-primary-50 px-2 text-xs font-bold text-primary-600">
        {count}
      </span>
    </button>
  );
}

function ProfileNetworkCard({
  requestsCount,
  prepMatesCount,
  onOpenRequests,
  onOpenPrepMates,
}: ProfileNetworkCardProps) {
  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      <div className="mb-3 flex items-center gap-2">
        <Icon
          icon="solar:users-group-two-rounded-linear"
          className="text-xl text-primary-600"
        />
        <h2 className="text-base font-bold text-text-primary">Your Network</h2>
      </div>

      <div className="space-y-3">
        <NetworkRow
          icon="solar:user-plus-linear"
          title="PrepMate requests"
          subtitle="People who want to connect with you"
          count={requestsCount}
          onClick={onOpenRequests}
        />

        <NetworkRow
          icon="solar:user-plus-linear"
          title="Your PrepMates"
          subtitle="People you're connected with"
          count={prepMatesCount}
          onClick={onOpenPrepMates}
        />
      </div>
    </div>
  );
}

export default ProfileNetworkCard;
