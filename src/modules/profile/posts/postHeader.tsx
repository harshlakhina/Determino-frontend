import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import type { ProfilePostHeaderProps } from "../types";
import { getRelativeTime } from "@/common/utils/dateTime";

const PostHeader = ({ post }: ProfilePostHeaderProps) => {
  const { postList } = STRINGS.connect;

  return (
    <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          <Icon icon={ICONS.user} className="text-2xl" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-x-2">
            <span className="truncate text-[15px] font-semibold leading-[1.3] text-text-primary">
              {post.author.name}
            </span>

            {post.author.exam && (
              <span className="truncate rounded-md bg-primary-50 px-1.5 py-[1px] text-[11px] font-semibold leading-[1.4] text-primary-600">
                {post.author.exam}
              </span>
            )}
          </div>

          <span className="text-[12.5px] leading-[1.4] text-text-secondary">
            {getRelativeTime(post.createdAt)}
          </span>
        </div>
      </div>

      <button
        type="button"
        aria-label={postList.moreOptions}
        className="shrink-0 rounded-full p-2 text-text-secondary transition hover:bg-background-secondary hover:text-text-primary"
      >
        <Icon icon={ICONS.menuDots} className="text-lg" />
      </button>
    </div>
  );
};

export default PostHeader;
