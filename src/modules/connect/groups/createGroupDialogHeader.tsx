import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import type { CreateGroupDialogHeaderProps } from "../types";

function CreateGroupDialogHeader({ onClose }: CreateGroupDialogHeaderProps) {
  const { createGroups } = STRINGS.connect;

  return (
    <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-neutral-200 px-5 sm:px-6">
      <h1 className="text-[18px] font-bold text-[#202331]">
        {createGroups.titleInputPlaceholder}
      </h1>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
      >
        <Icon icon={ICONS.cross} className="h-5 w-5" />
      </button>
    </div>
  );
}

export default CreateGroupDialogHeader;
