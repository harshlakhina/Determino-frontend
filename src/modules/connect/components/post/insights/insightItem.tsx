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

  if (seconds < 60) {
    return "just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  if (hours < 24) {
    return `${hours}h ago`;
  }

  if (days < 7) {
    return `${days}d ago`;
  }

  if (weeks < 5) {
    return `${weeks}w ago`;
  }

  if (months < 12) {
    return `${months}mo ago`;
  }

  return `${years}y ago`;
}

function InsightItem({ insight }: InsightItemProps) {
  const authorName = insight.authorName?.trim() || "Unknown";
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
              · {formatCreatedAt(insight.createdAt)}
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
            ? "This insight has been deleted."
            : insight.content}
        </p>
      </div>
    </div>
  );
}

export default InsightItem;
