import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import type { PendingQuestionProps } from "../types";

function PendingQuestion({ name = "You" }: PendingQuestionProps) {
  return (
    <article className="w-full min-w-0 rounded-2xl border border-border-default bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background-secondary">
          <span className="text-xs font-semibold text-text-secondary">
            {name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>

        {/* User */}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-text-primary">{name}</p>

          <div className="mt-1 flex items-center gap-1.5">
            <Icon
              icon={ICONS.loading}
              className="h-3.5 w-3.5 animate-spin text-primary-600"
            />

            <span className="text-xs font-medium text-text-secondary">
              Posting your question...
            </span>
          </div>
        </div>
      </div>

      {/* Pending content */}
      <div className="mt-5 space-y-3">
        <div className="h-4 w-4/5 animate-pulse rounded bg-background-secondary" />
        <div className="h-3 w-full animate-pulse rounded bg-background-secondary" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-background-secondary" />
      </div>

      {/* Pending footer */}
      <div className="mt-5 flex items-center justify-between border-t border-border-default pt-3">
        <span className="text-xs text-text-tertiary">Please wait...</span>

        <div className="h-8 w-20 animate-pulse rounded-lg bg-background-secondary" />
      </div>
    </article>
  );
}

export default PendingQuestion;
