import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";

function PendingGroup() {
  return (
    <div className="rounded-[16px] border border-primary-100 bg-white p-4">
      <div className="flex items-start gap-3">
        {/* Group avatar placeholder */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-500">
          G
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 w-3/5 animate-pulse rounded bg-neutral-200" />
          <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-200" />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="h-3 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-neutral-200" />
      </div>

      {/* Single loader */}
      <div className="mt-4 flex h-9 items-center justify-center gap-2 rounded-[10px] bg-primary-50 text-[13px] font-semibold text-primary-600">
        <Icon icon={ICONS.loading} className="h-4 w-4 animate-spin" />
        Creating group...
      </div>
    </div>
  );
}

export default PendingGroup;
