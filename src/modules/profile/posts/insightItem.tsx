import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { formatCompactRelativeTime as formatCreatedAt } from "@/common/utils/dateTime";
import type { InsightItemProps } from "../types";
import { deleteLikeCommentRequest, likeCommentRequest } from "../slice";

function InsightItem({ insight }: InsightItemProps) {
  const { insights } = STRINGS.connect;
  const dispatch = useAppDispatch();

  const authorName = insight.authorName?.trim() || insights.unknownAuthor;
  const firstLetter = authorName.charAt(0).toUpperCase();

  function handleLikeButton() {
    if (insight.isLike) {
      dispatch(deleteLikeCommentRequest(insight.id));
    } else {
      dispatch(likeCommentRequest(insight.id));
    }
  }

  return (
    <div className="flex w-full gap-3 border-b border-border-default px-0 py-4">
      {/* Avatar */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${
          insight.authorColor || "bg-sky-400"
        }`}
      >
        {firstLetter}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        {/* Author + Time */}
        <div className="flex items-baseline gap-1.5">
          <span className="truncate text-sm font-semibold leading-5 text-text-primary">
            {authorName}
          </span>

          {insight.createdAt && (
            <>
              <span className="text-xs text-text-secondary">·</span>

              <span className="shrink-0 text-xs text-text-secondary">
                {insight.isPending
                  ? "Posting..."
                  : formatCreatedAt(insight.createdAt)}
              </span>
            </>
          )}
        </div>

        {/* Insight text */}
        <p
          className={`mt-1.5 break-words text-[14px] leading-5 ${
            insight.isDeleted
              ? "italic text-text-secondary"
              : "text-text-primary"
          }`}
        >
          {insight.isDeleted ? insights.deleted : insight.content}
        </p>

        {/* Actions */}
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleLikeButton}
            aria-label={insight.isLike ? insights.liked : insights.like}
            className={`inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors ${
              insight.isLike ? "text-primary-600" : "text-text-secondary"
            }`}
          >
            <Icon
              icon={insight.isLike ? ICONS.heart : ICONS.heartOutline}
              className={`h-4 w-4 ${
                insight.isLike ? "text-primary-600" : "text-text-secondary"
              }`}
            />
            <span>{insight.likeCount ?? 0}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default InsightItem;
