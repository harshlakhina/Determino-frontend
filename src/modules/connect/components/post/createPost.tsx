import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import type { CreatePostProps } from "../../types";

const CreatePost = ({ onClick }: CreatePostProps) => {
  const { createPost } = STRINGS.connect;

  return (
    <div className="rounded-xl border border-border-default bg-white">
      <div className="flex items-center justify-between gap-3 p-4">
        <button
          type="button"
          onClick={onClick}
          className="flex flex-1 items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50">
            <Icon icon={ICONS.user} className="text-xl text-primary-600" />
          </div>

          <span className="truncate text-sm text-text-secondary">
            {createPost.placeholder}
          </span>
        </button>

        <button
          type="button"
          onClick={onClick}
          className="flex shrink-0 items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
        >
          <Icon icon={ICONS.edit} className="text-base" />
          {createPost.title}
        </button>
      </div>

      <div className="flex items-center gap-1 border-t border-border-default px-4 py-2">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
        >
          <Icon icon={ICONS.image} className="text-base" />
          {createPost.image}
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
        >
          <Icon icon={ICONS.link} className="text-base" />
          {createPost.link}
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
        >
          <Icon icon={ICONS.poll} className="text-base" />
          {createPost.poll}
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
        >
          <Icon icon={ICONS.document} className="text-base" />
          {createPost.document}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
