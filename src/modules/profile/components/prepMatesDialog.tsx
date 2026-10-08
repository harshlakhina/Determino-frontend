import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";
import type { PrepMatesDialogProps } from "../types";
import { useNavigate } from "react-router-dom";

function PrepMatesDialog({
  open,
  onClose,
  prepMates,
  loadMoreLoading,
  hasMore,
  onLoadMore,
}: PrepMatesDialogProps) {
  const navigate = useNavigate();
  const handlePrepMatesScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;

    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;

    if (!isNearBottom || !hasMore || loadMoreLoading) {
      return;
    }

    onLoadMore();
  };
  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-light px-5 py-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">PrepMates</h2>

          <p className="mt-0.5 text-sm text-text-secondary">
            People you’re preparing alongside.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
            {prepMates.length}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-background-secondary"
            aria-label="Close PrepMates"
          >
            <Icon icon="solar:close-linear" className="text-xl" />
          </button>
        </div>
      </div>

      {/* Count */}
      <div className="border-b border-border-light bg-background-secondary px-5 py-4">
        <p className="text-sm text-text-tertiary">
          {prepMates.length} PrepMates
        </p>
      </div>

      {/* List */}
      <div
        className="min-h-0 flex-1 overflow-y-auto px-5"
        onScroll={handlePrepMatesScroll}
      >
        {prepMates.length > 0 ? (
          prepMates.map((mate) => {
            const initials = mate.user.name
              .split(" ")
              .map((name) => name.charAt(0))
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={mate.connectionId}
                className="flex items-center gap-4 border-b border-border-light py-5 last:border-b-0"
              >
                {/* Avatar */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-50 text-base font-bold text-primary-600">
                  {mate.user.avatar ? (
                    <img
                      src={mate.user.avatar}
                      alt={mate.user.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-text-primary">
                      {mate.user.name}
                    </h3>

                    <span className="inline-flex items-center gap-1 rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
                      PrepMate
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-text-secondary">
                    {mate.user.role}
                  </p>

                  <p className="mt-1 text-xs text-text-tertiary">
                    Connected {new Date(mate.connectedAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Action */}
                <button
                  type="button"
                  onClick={() => navigate(`/profile/${mate.user.id}`)}
                  className="shrink-0 text-sm font-semibold text-primary-600 transition hover:text-primary-700"
                >
                  View profile
                </button>
              </div>
            );
          })
        ) : (
          <div className="flex min-h-40 items-center justify-center">
            <p className="text-sm text-text-secondary">No PrepMates found.</p>
          </div>
        )}

        {loadMoreLoading && (
          <div className="flex items-center justify-center py-4">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-[#6658E8]" />
            <span className="ml-2 text-[10px] font-medium text-gray-400">
              Loading more PrepMates...
            </span>
          </div>
        )}
      </div>
    </Dialog>
  );
}

export default PrepMatesDialog;
