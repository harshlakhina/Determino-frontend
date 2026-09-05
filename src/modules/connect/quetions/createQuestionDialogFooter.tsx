import { STRINGS } from "@/common/constants/string";
import LoadingButton from "@/common/components/loadingButton";
import type { CreateQuestionDialogFooterProps } from "../types";

function CreateQuestionDialogFooter({
  onClose,
  loading = false,
}: CreateQuestionDialogFooterProps) {
  const { createQuestion } = STRINGS.connect;

  return (
    <footer className="flex h-[58px] shrink-0 items-center justify-between gap-2 border-t border-border-default bg-white px-6">
      <button
        type="button"
        onClick={onClose}
        disabled={loading}
        className="rounded-lg bg-background-secondary px-4 py-2 text-[14px] font-medium text-text-secondary transition hover:bg-background-tertiary disabled:opacity-50"
      >
        {createQuestion.cancelButton}
      </button>

      <LoadingButton
        type="submit"
        disabled={loading}
        fullWidth={false}
        className="!h-9 !min-h-0 !rounded-md !px-5 !text-sm !font-medium !shadow-none hover:!translate-y-0"
      >
        {createQuestion.createQuestionButton}
      </LoadingButton>
    </footer>
  );
}

export default CreateQuestionDialogFooter;
