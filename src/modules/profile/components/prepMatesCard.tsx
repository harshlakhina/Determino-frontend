import { type MouseEventHandler } from "react";

type PrepMate = {
  id: number;
  initials: string;
};

type PrepMatesCardProps = {
  prepMates: PrepMate[];
  onViewAll: MouseEventHandler<HTMLButtonElement>;
};

function PrepMatesCard({ prepMates, onViewAll }: PrepMatesCardProps) {
  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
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
          12
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center">
          {prepMates.map((mate) => (
            <div
              key={mate.id}
              className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary-400 to-primary-600 text-[10px] font-bold text-white first:ml-0"
            >
              {mate.initials}
            </div>
          ))}

          <div className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-primary-50 text-[11px] font-bold text-primary-600">
            +9
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="shrink-0 text-xs font-semibold text-primary-600 hover:text-primary-700"
        >
          View all
        </button>
      </div>
    </div>
  );
}

export default PrepMatesCard;
