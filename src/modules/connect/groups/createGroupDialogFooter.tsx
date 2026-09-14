import LoadingButton from "@/common/components/loadingButton";
import { STRINGS } from "@/common/constants/string";
import type { CreateGroupDialogFooterProps } from "../types";

function CreateGroupDialogFooter({
  onClose,
  disabled = false,
  loading,
}: CreateGroupDialogFooterProps) {
  const { createGroups } = STRINGS.connect;

  return (
    <div className="flex h-[64px] shrink-0 items-center justify-between border-t border-neutral-200 px-5 sm:px-6">
      <button
        type="button"
        onClick={onClose}
        className="rounded-lg px-2 py-1.5 text-[14px] font-semibold text-[#686C7E] hover:bg-neutral-50"
      >
        {STRINGS.common.cancel}
      </button>

      <LoadingButton
        type="submit"
        disabled={disabled || loading}
        loadingText={createGroups.createGroupLoading}
        loading={loading}
        fullWidth={false}
        className="!h-9 !w-auto !rounded-[10px] !px-5 !text-[14px]"
      >
        {createGroups.createGroupBtn}
      </LoadingButton>
    </div>
  );
}

export default CreateGroupDialogFooter;
