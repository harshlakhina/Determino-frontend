import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type { CreatePostMediaActionsProps } from "../types";

function CreatePostMediaActions({
  showLink,
  onToggleLink,
  onSelectImage,
  onSelectDocument,
  showImage,
  showDocument,
  showPoll,
  onTogglePoll,
}: CreatePostMediaActionsProps) {
  const { createPost } = STRINGS.connect;

  return (
    <div className="px-4 py-3">
      <p className="mb-2 text-[13px] font-medium text-text-secondary">
        {createPost.addToPost}
      </p>

      <div className="flex flex-wrap gap-2">
        {/* IMAGE */}
        <button
          type="button"
          onClick={onSelectImage}
          className={`inline-flex h-[34px] items-center gap-[6px] rounded-[7px] border px-[10px] text-[12px] font-medium transition ${
            showImage
              ? "border-primary-600 bg-primary-50 text-primary-600"
              : "border-border-default text-text-secondary hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600"
          }`}
        >
          <Icon icon={ICONS.image} className="text-[17px]" />
          <span>{createPost.image}</span>
        </button>

        {/* LINK */}
        <button
          type="button"
          onClick={onToggleLink}
          className={`inline-flex h-[34px] items-center gap-[6px] rounded-[7px] border px-[10px] text-[12px] font-medium transition ${
            showLink
              ? "border-primary-600 bg-primary-50 text-primary-600"
              : "border-border-default text-text-secondary hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600"
          }`}
        >
          <Icon icon={ICONS.link} className="text-[17px]" />
          <span>{createPost.link}</span>
        </button>

        {/* POLL */}
        <button
          type="button"
          onClick={onTogglePoll}
          className={`inline-flex h-[34px] items-center gap-[6px] rounded-[7px] border px-[10px] text-[12px] font-medium transition ${
            showPoll
              ? "border-primary-600 bg-primary-50 text-primary-600"
              : "border-border-default text-text-secondary hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600"
          }`}
        >
          <Icon icon={ICONS.poll} className="text-[17px]" />
          <span>{createPost.poll}</span>
        </button>

        {/* DOCUMENT */}

        <button
          type="button"
          onClick={onSelectDocument}
          className={`inline-flex h-[34px] items-center gap-[6px] rounded-[7px] border px-[10px] text-[12px] font-medium transition ${
            showDocument
              ? "border-primary-600 bg-primary-50 text-primary-600"
              : "border-border-default text-text-secondary hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600"
          }`}
        >
          <Icon icon={ICONS.document} className="text-[17px]" />
          <span>{createPost.document}</span>
        </button>
      </div>
    </div>
  );
}

export default CreatePostMediaActions;
