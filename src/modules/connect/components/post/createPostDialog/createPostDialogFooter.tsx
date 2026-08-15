import { STRINGS } from "@/common/constants/string";
import type { CreatePostDialogFooterProps } from "@/modules/connect/types";

function CreatePostDialogFooter({ onClose }: CreatePostDialogFooterProps) {
  const { createPost } = STRINGS.connect;

  return (
    <footer className="flex h-[58px] shrink-0 items-center justify-between gap-2 border-t border-border-default bg-white px-6">
      <button
        type="button"
        onClick={onClose}
        className="rounded-lg px-4 py-2 text-[14px] font-medium text-text-secondary transition bg-background-secondary hover:bg-background-tertiary"
      >
        {createPost.cancel}
      </button>

      <button
        type="submit"
        className="rounded-lg bg-primary-600 px-7 py-2 text-[14px] font-semibold text-white transition hover:bg-primary-700"
      >
        {createPost.post}
      </button>
    </footer>
  );
}

export default CreatePostDialogFooter;
