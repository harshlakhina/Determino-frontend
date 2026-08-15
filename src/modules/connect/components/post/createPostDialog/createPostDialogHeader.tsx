import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import type { CreatePostDialogHeaderProps } from "@/modules/connect/types";

function CreatePostDialogHeader({ onClose }: CreatePostDialogHeaderProps) {
  const { createPost, header } = STRINGS.connect;

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-border-default px-6">
      <div>
        <h2 className="text-[20px] font-semibold leading-6 text-text-primary">
          {createPost.title}
        </h2>

        <p className="mt-1 text-[14px] leading-5 text-text-secondary">
          {createPost.subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label={header.closeAriaLabel || "Close"}
        className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition hover:bg-background-secondary"
      >
        <Icon icon="solar:close-circle-linear" className="text-[23px]" />
      </button>
    </header>
  );
}

export default CreatePostDialogHeader;
