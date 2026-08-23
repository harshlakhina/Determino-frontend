import { STRINGS } from "@/common/constants/string";
import type { InsightItemProps } from "@/modules/connect/types";

function formatCreatedAt(createdAt: string | undefined): string {
  if (!createdAt) return "";

  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) return "";

  const diff = Math.max(0, Date.now() - date.getTime());

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const { relativeTime } = STRINGS.connect.insights;

  if (seconds < 60) {
    return relativeTime.justNow;
  }

  if (minutes < 60) {
    return `${minutes}${relativeTime.minuteAgo}`;
  }

  if (hours < 24) {
    return `${hours}${relativeTime.hourAgo}`;
  }

  if (days < 7) {
    return `${days}${relativeTime.dayAgo}`;
  }

  if (weeks < 5) {
    return `${weeks}${relativeTime.weekAgo}`;
  }

  if (months < 12) {
    return `${months}${relativeTime.monthAgo}`;
  }

  return `${years}${relativeTime.yearAgo}`;
}

function InsightItem({ insight }: InsightItemProps) {
  const { insights } = STRINGS.connect;
  const authorName = insight.authorName?.trim() || insights.unknownAuthor;
  const firstLetter = authorName.charAt(0).toUpperCase();

  return (
    <div className="flex gap-3 border-b border-border-default py-4">
      {/* Avatar */}
      <div
        className={`
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-full
          text-sm font-bold text-white
          ${insight.authorColor || "bg-sky-400"}
        `}
      >
        {firstLetter}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-semibold text-text-primary">
            {authorName}
          </span>

          {insight.createdAt && (
            <span className="text-xs text-text-secondary">
              ┬╖ {formatCreatedAt(insight.createdAt)}
            </span>
          )}
        </div>

        <p
          className={`mt-1 break-words text-[13.5px] leading-5 ${
            insight.isDeleted
              ? "italic text-text-secondary"
              : "text-text-primary"
          }`}
        >
          {insight.isDeleted
            ? insights.deleted
            : insight.content}
        </p>
      </div>
    </div>
  );
}

export default InsightItem;