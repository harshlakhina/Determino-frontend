import { type MouseEventHandler } from "react";

type PrepMateRequestCardProps = {
  onViewAll: MouseEventHandler<HTMLButtonElement>;
};

function PrepMateRequestCard({ onViewAll }: PrepMateRequestCardProps) {
  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
          AK
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-text-primary">
                Arjun Kumar
              </h3>

              <p className="mt-0.5 text-xs text-text-secondary">
                SSC Aspirant · CGL 2026
              </p>
            </div>

            <span className="shrink-0 text-[11px] text-text-tertiary">
              Yesterday
            </span>
          </div>

          <p className="mt-2 break-words text-xs leading-4 text-text-secondary">
            “Would like to join your study network and exchange mock-test
            strategies.”
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              className="rounded-lg bg-primary-600 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-primary-700"
            >
              Accept PrepMate
            </button>

            <button
              type="button"
              className="rounded-lg border border-border-default bg-background-card px-3 py-2 text-[11px] font-semibold text-text-secondary transition hover:bg-background-secondary"
            >
              Not now
            </button>

            <button
              type="button"
              className="px-1.5 py-2 text-[11px] font-semibold text-primary-600 transition hover:text-primary-700"
            >
              View profile
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-light pt-4">
        <span className="text-xs text-text-tertiary">3 pending requests</span>

        <button
          type="button"
          onClick={onViewAll}
          className="text-xs font-semibold text-primary-600 hover:text-primary-700"
        >
          View all
        </button>
      </div>
    </div>
  );
}

export default PrepMateRequestCard;
