import { STRINGS } from "@/common/constants/string";
import LoadingButton from "@/common/components/loadingButton";
import type { CreatePostDialogFooterProps } from "@/modules/connect/types";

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
        loading={loading}
        fullWidth={false}
        className="h-9 min-h-0 px-7 sm:h-9 text-[14px] sm:text-[14px] rounded-lg bg-primary-600 font-semibold text-white shadow-none hover:bg-primary-700 hover:translate-y-0"
      >
        {createPost.post}
      </LoadingButton>
    </footer>
  );
}

export default CreatePostDialogFooter;
