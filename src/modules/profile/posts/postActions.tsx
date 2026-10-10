import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import type { ProfilePostActionsProps } from "../types";

const PostActions = ({
  post,
  labels,
  onHelpful,
  onInsights,
  onSave,
  helpfulLoading,
}: ProfilePostActionsProps) => {
  return (
    <div className="grid grid-cols-2 gap-1.5 p-2 sm:flex sm:items-center sm:justify-start sm:gap-2 sm:px-4 sm:py-2">
      {/* Helpful / Like */}
      <button
        type="button"
        disabled={helpfulLoading}
        onClick={onHelpful}
        className={`group flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-[12.5px] sm:text-[13px] font-medium transition-all duration-150 select-none active:scale-95 sm:flex-initial sm:px-4 ${
          post.isHelpful
            ? "bg-primary-50 text-primary-600 font-semibold"
            : "text-text-secondary hover:bg-neutral-100/80 hover:text-primary-600"
        }`}
      >
        <Icon
          icon={ICONS.like}
          className={`shrink-0 text-[18px] sm:text-[19px] transition-transform duration-200 ${
            post.isHelpful ? "scale-110 text-primary-600" : "group-hover:scale-110"
          } ${helpfulLoading ? "animate-pulse" : ""}`}
        />

        <span className="whitespace-nowrap">
          {post.helpfulCount === 0
            ? labels.helpful
            : `${post.helpfulCount} ${labels.helpful}`}
        </span>
      </button>

      {/* Insights / Comments */}
      <button
        type="button"
        onClick={onInsights}
        className="group flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-[12.5px] sm:text-[13px] font-medium text-text-secondary transition-all duration-150 select-none hover:bg-neutral-100/80 hover:text-primary-600 active:scale-95 sm:flex-initial sm:px-4"
      >
        <Icon
          icon={ICONS.insights}
          className="shrink-0 text-[18px] sm:text-[19px] transition-transform duration-200 group-hover:scale-110"
        />
        <span className="whitespace-nowrap">
          {post.replyCount === 0
            ? labels.insights
            : `${post.replyCount} ${labels.insights}`}
        </span>
      </button>

      {/* Bookmark / Save */}
      <button
        type="button"
        onClick={onSave}
        className={`group flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-[12.5px] sm:text-[13px] font-medium transition-all duration-150 select-none active:scale-95 sm:flex-initial sm:px-4 ${
          post.isSaved
            ? "bg-primary-50 text-primary-600 font-semibold"
            : "text-text-secondary hover:bg-neutral-100/80 hover:text-primary-600"
        }`}
      >
        <Icon
          icon={ICONS.bookmark}
          className={`shrink-0 text-[18px] sm:text-[19px] transition-transform duration-200 ${
            post.isSaved ? "scale-110 text-primary-600" : "group-hover:scale-110"
          }`}
        />
        <span className="whitespace-nowrap">
          {post.isSaved ? labels.saved : labels.save}
        </span>
      </button>

      {/* Share */}
      <button
        type="button"
        className="group flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-[12.5px] sm:text-[13px] font-medium text-text-secondary transition-all duration-150 select-none hover:bg-neutral-100/80 hover:text-primary-600 active:scale-95 sm:flex-initial sm:px-4"
      >
        <Icon
          icon={ICONS.share}
          className="shrink-0 text-[18px] sm:text-[19px] transition-transform duration-200 group-hover:scale-110"
        />
        <span className="whitespace-nowrap">{labels.share}</span>
      </button>
    </div>
  );
};

export default PostActions;
