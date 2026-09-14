import { Icon } from "@iconify/react";

import { STRINGS } from "@/common/constants/string";

function EmptyGroupsState() {
  const { createGroups } = STRINGS.connect;

  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[16px] border border-dashed border-neutral-200 bg-white px-6 py-10 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
        <Icon
          icon="solar:users-group-rounded-outline"
          className="h-7 w-7 text-primary-500"
        />
      </div>

      <h3 className="text-[16px] font-bold text-text-primary">
        {createGroups.emptyTitle}
      </h3>

      <p className="mt-1.5 max-w-[360px] text-[13px] leading-5 text-text-secondary">
        {createGroups.emptyDescription}
      </p>
    </div>
  );
}

export default EmptyGroupsState;
