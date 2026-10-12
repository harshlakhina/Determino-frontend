import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";
import { getRelativeTime } from "@/modules/connect";
import type { PrepMateRequestsDialogProps } from "../types";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { acceptConnectionRequest, declineConnectionRequest } from "../slice";
import { ICONS } from "@/common/constants/icons";
import { useNavigate } from "react-router-dom";

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

function PrepMateRequestsDialog({
  open,
  onClose,
  pendingRequests,
  loadMoreLoading,
  hasMore,
  onLoadMore,
}: PrepMateRequestsDialogProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    acceptConnectionLoading,
    acceptConnectionData,
    declineConnectionLoading,
    declineConnectionData,
  } = useAppSelector((state) => state.profile);

  const handleAcceptConnectionRequest = (connectionId: string) => {
    dispatch(acceptConnectionRequest(connectionId));
  };

  const handleDeclineConnectionRequest = (connectionId: string) => {
    dispatch(declineConnectionRequest(connectionId));
  };

  const handlePendingRequestScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;

    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;

    if (!isNearBottom || !hasMore || loadMoreLoading) {
      return;
    }

    onLoadMore();
  };
  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-light px-5 py-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            PrepMate requests
          </h2>

          <p className="mt-0.5 text-sm text-text-secondary">
            People who want to prepare alongside you.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-primary-50 px-2 text-sm font-bold text-primary-600">
            {pendingRequests.length}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-background-secondary"
          >
            <Icon icon="solar:close-linear" className="text-xl" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 border-b border-border-light bg-background-secondary px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-tertiary">
          {pendingRequests.length}{" "}
          {pendingRequests.length === 1 ? "person wants" : "people want"} to be
          your PrepMate
        </p>

        <div className="relative w-full sm:w-64">
          <Icon
            icon="solar:magnifer-linear"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-text-tertiary"
          />

          <input
            type="text"
            placeholder="Search requests"
            className="h-11 w-full rounded-xl border border-border-default bg-background-card pl-10 pr-3 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-primary-600"
          />
        </div>
      </div>

      {/* Requests */}
      <div
        className="min-h-0 flex-1 overflow-y-auto px-5"
        onScroll={handlePendingRequestScroll}
      >
        {pendingRequests.length > 0 ? (
          pendingRequests.map((request) => {
            const { requester } = request;
            const isAccepting = acceptConnectionLoading[request.connectionId];
            const isAccepted = acceptConnectionData[request.connectionId];
            const isDeclining = declineConnectionLoading[request.connectionId];
            const isDeclined = declineConnectionData[request.connectionId];

            return (
              <div
                key={request.connectionId}
                className="flex flex-col gap-3 border-b border-border-light py-5 last:border-b-0 lg:flex-row lg:items-center"
              >
                {/* Avatar */}
                {requester.avatar ? (
                  <img
                    src={requester.avatar}
                    alt={requester.name}
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
                    {getInitials(requester.name)}
                  </div>
                )}

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-text-primary">
                      {requester.name}
                    </h3>

                    <span className="text-xs text-text-tertiary">
                      {getRelativeTime(request.createdAt)}
                    </span>
                  </div>

                  <p className="mt-0.5 text-sm text-text-secondary">
                    {requester.role == "CLEARED_CANDIDATE"
                      ? "Qualified"
                      : "Aspirant"}
                  </p>

                  <p className="mt-1.5 max-w-xl text-sm leading-5 text-text-secondary">
                    Wants to connect with you as a PrepMate.
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-3 flex items-center gap-1.5">
                  {isDeclined ? (
                    <button
                      type="button"
                      disabled
                      className="flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-[10px] font-semibold text-red-600"
                    >
                      <Icon icon={ICONS.closeCircle} className="text-sm" />
                      Request Declined
                    </button>
                  ) : isAccepted ? (
                    <button
                      type="button"
                      disabled
                      className="flex items-center gap-1 rounded-lg bg-primary-50 px-2.5 py-1.5 text-[10px] font-semibold text-primary-600"
                    >
                      <Icon icon={ICONS.checkCircle} className="text-sm" />
                      PrepMate Added
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={isAccepting}
                        onClick={() =>
                          handleAcceptConnectionRequest(request.connectionId)
                        }
                        className="flex items-center gap-1 rounded-lg bg-primary-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        <Icon
                          icon={isAccepting ? ICONS.loading : ICONS.checkCircle}
                          className={`text-sm ${
                            isAccepting ? "animate-spin" : ""
                          }`}
                        />

                        {isAccepting ? "Accepting..." : "Accept PrepMate"}
                      </button>

                      <button
                        type="button"
                        disabled={isDeclining}
                        onClick={() =>
                          handleDeclineConnectionRequest(request.connectionId)
                        }
                        className="rounded-lg border border-border-default bg-background-card px-2.5 py-1.5 text-[10px] font-semibold text-text-secondary transition hover:bg-background-secondary disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isDeclining ? "Declining..." : "Not now"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/profile/${request.requester.id}`)
                        }
                        className="shrink-0 text-[12px] font-semibold text-primary-600 transition hover:text-primary-700"
                      >
                        View profile
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
              <Icon
                icon="solar:user-plus-linear"
                className="text-2xl text-primary-600"
              />
            </div>

            <h3 className="mt-3 text-sm font-semibold text-text-primary">
              No pending requests
            </h3>

            <p className="mt-1 text-xs text-text-tertiary">
              New PrepMate requests will appear here.
            </p>
          </div>
        )}

        {loadMoreLoading && (
          <div className="flex items-center justify-center py-4">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-[#6658E8]" />
            <span className="ml-2 text-[10px] font-medium text-gray-400">
              Loading more Pending Requests...
            </span>
          </div>
        )}
      </div>
    </Dialog>
  );
}

export default PrepMateRequestsDialog;
