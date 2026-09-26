
import { Icon } from "@iconify/react";

import { getRelativeTime } from "@/modules/connect";

import type { PrepMateRequestCardProps } from "../types";

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

function PrepMateRequestCard({
  pendingRequests,
  onViewAll,
}: PrepMateRequestCardProps) {
  const visibleRequests = pendingRequests.slice(0, 2);

  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-text-primary">
            PrepMate requests
          </h2>

          <p className="mt-0.5 text-xs text-text-secondary">
            People who want to connect with you
          </p>
        </div>

        {pendingRequests.length > 0 && (
          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-primary-50 px-2 text-xs font-bold text-primary-600">
            {pendingRequests.length}
          </span>
        )}
      </div>

      {/* Requests */}
      {visibleRequests.length > 0 ? (
        <div className="space-y-3">
          {visibleRequests.map((request) => {
            const { requester } = request;

            return (
              <div
                key={request.connectionId}
                className="rounded-xl border border-border-light bg-background-secondary/40 p-3"
              >
                <div className="flex gap-3">
                  {/* Avatar */}
                  {requester.avatar ? (
                    <img
                      src={requester.avatar}
                      alt={requester.name}
                      className="h-11 w-11 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
                      {getInitials(requester.name)}
                    </div>
                  )}

                  {/* User Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-text-primary">
                          {requester.name}
                        </h3>

                        <p className="mt-0.5 text-xs text-text-secondary">
                          {requester.role}
                        </p>
                      </div>

                      <span className="shrink-0 text-[10px] text-text-tertiary">
                        {getRelativeTime(request.createdAt)}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        className="flex items-center gap-1 rounded-lg bg-primary-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-primary-700"
                      >
                        <Icon
                          icon="solar:check-circle-linear"
                          className="text-sm"
                        />
                        Accept
                      </button>

                      <button
                        type="button"
                        className="rounded-lg border border-border-default bg-background-card px-2.5 py-1.5 text-[10px] font-semibold text-text-secondary transition hover:bg-background-secondary"
                      >
                        Not now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border-default px-4 py-6 text-center">
          <Icon
            icon="solar:user-plus-linear"
            className="mx-auto text-2xl text-text-tertiary"
          />

          <p className="mt-2 text-sm font-medium text-text-secondary">
            No pending requests
          </p>

          <p className="mt-1 text-xs text-text-tertiary">
            New PrepMate requests will appear here.
          </p>
        </div>
      )}

      {/* Footer */}
      {pendingRequests.length > 2 && (
        <div className="mt-4 flex items-center justify-between border-t border-border-light pt-3">
          <span className="text-xs text-text-tertiary">
            {pendingRequests.length-2}{" "}
            {pendingRequests.length-2 === 1
              ? "pending request"
              : "pending requests"}
          </span>

          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-semibold text-primary-600 transition hover:text-primary-700"
          >
            View all
          </button>
        </div>
      )}
    </div>
  );
}

export default PrepMateRequestCard;
