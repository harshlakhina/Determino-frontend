import { STRINGS } from "@/common/constants/string";
import type { CreateQuestionDialogHeaderProps } from "../types";
import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";

function CreateQuestionDialogHeader({
  onClose,
}: CreateQuestionDialogHeaderProps) {
  const { header } = STRINGS.connect;

  return (
    <div className="flex shrink-0 items-center justify-between border-b border-[#E9E9EE] px-6 py-4">
      <h2 className="text-[20px] font-bold text-[#24252F]">Ask a Question</h2>

      <button
        type="button"
        onClick={onClose}
        aria-label={header.closeAriaLabel}
        className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-background-secondary hover:text-text-primary"
      >
        <Icon icon={ICONS.cross} width={18} height={18} />
      </button>
    </div>
  );
}

export default CreateQuestionDialogHeader;
