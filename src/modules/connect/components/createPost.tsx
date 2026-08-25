import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import type { CreatePostProps } from "../types";

const CreatePost = ({ onClick }: CreatePostProps) => {
  const { createPost } = STRINGS.connect;

  return (
    <>
      {/* Create Post Card */}
      <div className="box-border w-full max-w-none min-w-0 overflow-hidden rounded-xl border border-border-default bg-white">
        {/* Header */}
        <div className="flex w-full min-w-0 items-center justify-between gap-3 p-3 sm:p-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50">
              <Icon icon={ICONS.user} className="text-xl text-primary-600" />
            </div>

            <span className="min-w-0 truncate text-sm text-text-secondary">
              {createPost.placeholder}
            </span>
          </div>

          <button
            type="button"
            onClick={onClick}
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700 md:flex"
          >
            <Icon icon={ICONS.edit} className="text-base" />
            <span>{createPost.title}</span>
          </button>
        </div>

        {/* Post Options */}
        <div className="w-full border-t border-border-default">
          <div
            className="
              flex w-full min-w-0 items-center gap-1
              overflow-x-auto px-2 py-2
              sm:px-4
              [&::-webkit-scrollbar]:hidden
              [-ms-overflow-style:none]
              [scrollbar-width:none]
            "
          >
            <button
              type="button"
              className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
            >
              <Icon icon={ICONS.image} className="shrink-0 text-base" />
              <span>{createPost.image}</span>
            </button>

            <button
              type="button"
              className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
            >
              <Icon icon={ICONS.link} className="shrink-0 text-base" />
              <span>{createPost.link}</span>
            </button>

            <button
              type="button"
              className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
            >
              <Icon icon={ICONS.poll} className="shrink-0 text-base" />
              <span>{createPost.poll}</span>
            </button>

            <button
              type="button"
              className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-primary-50 hover:text-primary-600"
            >
              <Icon icon={ICONS.document} className="shrink-0 text-base" />
              <span>{createPost.document}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Create Post Button */}
      <button
        type="button"
        onClick={onClick}
        aria-label={createPost.title}
        className="
          fixed bottom-24 right-5 z-50
          flex h-12 w-12 items-center justify-center
          rounded-full bg-primary-600 text-white shadow-lg
          transition-all duration-200
          hover:scale-105 hover:bg-primary-700
          active:scale-95
          sm:right-6
          md:hidden
        "
      >
        <Icon icon="mdi:plus" className="text-3xl" />
      </button>
    </>
  );
};

export default CreatePost;
