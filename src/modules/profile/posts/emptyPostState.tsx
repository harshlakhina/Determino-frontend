import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import type { EmptyPostStateProps } from "../types";

const EmptyPostState = ({
  title = "No posts yet",
  description = "You haven't shared any posts yet. Start sharing your thoughts and preparation journey with the community.",
}: EmptyPostStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-white px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
        <Icon icon={ICONS.discuss} className="text-2xl text-primary-600" />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-text-primary">{title}</h3>

      <p className="mt-1 max-w-sm text-xs leading-5 text-text-secondary">
        {description}
      </p>
    </div>
  );
};

export default EmptyPostState;
