import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { PostActionsProps } from "../types";

const PostActions = ({
  post,
  labels,
  onHelpful,
  onInsights,
  onSave,
}: PostActionsProps) => {
  return (
    <div className="mt-1 flex items-center px-3 py-1.5 sm:px-4">
      <button
        type="button"
        onClick={onHelpful}
        className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition sm:flex-none sm:px-5 ${
          post.isHelpful
            ? "text-primary-600"
            : "text-text-secondary hover:bg-background-secondary hover:text-primary-600"
        }`}
      >
        <Icon icon={ICONS.like} className="text-[17px]" />
        <span>
          {post.helpfulCount === 0
            ? labels.helpful
            : `${post.helpfulCount} ${labels.helpful}`}
        </span>
      </button>

      <button
        type="button"
        onClick={onInsights}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium text-text-secondary transition hover:bg-background-secondary hover:text-primary-600 sm:flex-none sm:px-5"
      >
        <Icon icon={ICONS.insights} className="text-[17px]" />
        <span>
          {post.replyCount === 0
            ? labels.insights
            : `${post.replyCount} ${labels.insights}`}
        </span>
      </button>

      <button
        type="button"
        onClick={onSave}
        className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition sm:flex-none sm:px-5 ${
          post.isSaved
            ? "text-primary-600"
            : "text-text-secondary hover:bg-background-secondary hover:text-primary-600"
        }`}
      >
        <Icon icon={ICONS.bookmark} className="text-[17px]" />
        <span>{post.isSaved ? labels.saved : labels.save}</span>
      </button>

      <button
        type="button"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium text-text-secondary transition hover:bg-background-secondary hover:text-primary-600 sm:flex-none sm:px-5"
      >
        <Icon icon={ICONS.share} className="text-[17px]" />
        <span>{labels.share}</span>
      </button>
    </div>
  );
};

export default PostActions;
