import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type { CreatePostMediaActionsProps } from "@/modules/connect/types";

function CreatePostMediaActions({
  showLink,
  onToggleLink,
  onSelectImage,
  onSelectDocument,
}: CreatePostMediaActionsProps) {
  const { createPost } = STRINGS.connect;

  return (
    <div className="px-4 py-3">
      <p className="mb-2 text-[13px] font-medium text-text-secondary">
        {createPost.addToPost}
      </p>

      <div className="flex flex-wrap gap-2">
        {/* IMAGE */}
        <label className="inline-flex h-[34px] cursor-pointer items-center gap-[6px] rounded-[7px] border border-border-default px-[10px] text-[12px] font-medium text-text-secondary transition hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600">
          <Icon icon={ICONS.image} className="text-[17px]" />
          <span>{createPost.image}</span>

          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                onSelectImage(file);
              }
            }}
          />
        </label>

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
          className="inline-flex h-[34px] items-center gap-[6px] rounded-[7px] border border-border-default px-[10px] text-[12px] font-medium text-text-secondary transition hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600"
        >
          <Icon icon={ICONS.poll} className="text-[17px]" />
          <span>{createPost.poll}</span>
        </button>

        {/* DOCUMENT */}
        <label className="inline-flex h-[34px] cursor-pointer items-center gap-[6px] rounded-[7px] border border-border-default px-[10px] text-[12px] font-medium text-text-secondary transition hover:border-primary-600 hover:bg-primary-50 hover:text-primary-600">
          <Icon icon={ICONS.document} className="text-[17px]" />
          <span>{createPost.document}</span>

          <input
            type="file"
            hidden
            accept=".pdf,.doc,.docx,.txt"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                onSelectDocument(file);
              }
            }}
          />
        </label>
      </div>
    </div>
  );
}

export default CreatePostMediaActions;
