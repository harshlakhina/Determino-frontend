import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import type { PendingQuestionAnswerCardProps } from "../types";

const PendingQuestionAnswerCard = ({
  content,
}: PendingQuestionAnswerCardProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-primary-200 bg-white p-3 shadow-sm sm:p-4">
      <div className="flex gap-3">
        {/* Vote */}
        <div className="flex shrink-0 flex-col items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-default bg-gray-50 text-gray-300">
            <Icon icon={ICONS.arrowUp} className="h-4 w-4" />
          </div>

          <span className="mt-1.5 text-sm font-bold text-text-primary">0</span>
        </div>

        <div className="min-w-0 flex-1">
          {/* Author + Status */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600">
                <span className="text-[10px] font-bold text-white">U</span>
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-xs font-semibold text-text-primary sm:text-sm">
                  You
                </h3>

                <p className="text-[11px] text-text-tertiary">Just now</p>
              </div>
            </div>

            {/* Pending Status */}
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-semibold text-primary-600">
              <span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
              Posting
            </span>
          </div>

          {/* Pending Answer Content */}
          <p className="mt-3 break-words whitespace-pre-wrap text-sm leading-5 text-text-primary [overflow-wrap:anywhere]">
            {content}...
          </p>
        </div>
      </div>
    </div>
  );
};

export default PendingQuestionAnswerCard;
