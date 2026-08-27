import { STRINGS } from "@/common/constants/string";
import LoadingButton from "@/common/components/loadingButton";
import type { CreatePostDialogFooterProps } from "../types";

function CreatePostDialogFooter({
  onClose,
  loading = false,
}: CreatePostDialogFooterProps) {
  const { createPost } = STRINGS.connect;

  return (
    <footer className="flex h-[58px] shrink-0 items-center justify-between gap-2 border-t border-border-default bg-white px-6">
      <button
        type="button"
        onClick={onClose}
        disabled={loading}
        className="rounded-lg px-4 py-2 text-[14px] font-medium text-text-secondary transition bg-background-secondary hover:bg-background-tertiary disabled:opacity-50"
      >
        {createPost.cancel}
      </button>

      <LoadingButton
        type="submit"
        disabled={loading}
        fullWidth={false}
        className="!h-9 !min-h-0 !rounded-md !px-5 !text-sm !font-medium !shadow-none hover:!translate-y-0"
      >
        {createPost.post}
      </LoadingButton>
    </footer>
  );
}

export default CreatePostDialogFooter;
