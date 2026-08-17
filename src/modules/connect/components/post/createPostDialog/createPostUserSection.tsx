import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { getDisplayName, getInitials } from "@/modules/connect/utils";

function CreatePostUserSection() {
  const loggedInUser = useSelector((state: RootState) => state.login.user);

  const displayName = getDisplayName(
    loggedInUser?.profile?.firstName,
    loggedInUser?.profile?.lastName,
  );

  const displayRole = loggedInUser?.profile?.role;
  const initials = getInitials(displayName);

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

          <p className="text-[12px] font-semibold leading-5 text-text-secondary">
            {displayRole}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreatePostUserSection;
