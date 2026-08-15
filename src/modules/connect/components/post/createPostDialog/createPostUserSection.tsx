import { STRINGS } from "@/common/constants/string";
import type { CreatePostUserSectionProps } from "@/modules/connect/types";

function CreatePostUserSection({
  userName,
  userRole,
}: CreatePostUserSectionProps) {
  const { createPost } = STRINGS.connect;

  const displayName = userName || createPost.userName;
  const displayRole = userRole || createPost.userRole;
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center px-4">
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-primary-600">
          <span className="text-[15px] font-semibold leading-none text-white">
            {initials}
          </span>
        </div>

        {/* User Information */}
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-5 text-text-primary">
            {displayName}
          </p>

          <button
            type="button"
            className="mt-[1px] flex items-center gap-[4px] whitespace-nowrap text-left text-[13px] leading-[18px] text-text-secondary"
          >
            <span>{displayRole}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreatePostUserSection;
