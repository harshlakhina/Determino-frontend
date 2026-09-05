import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import type { GroupCardProps } from "../types";
import { joinGroupRequest } from "../slice";
import { STRINGS } from "@/common/constants/string";

function GroupCard({ group }: GroupCardProps) {
  const { groups } = STRINGS.connect;
  const dispatch = useAppDispatch();
  const isJoining = useAppSelector(
    (state) => state.connect.joinGroupLoading[group.id] ?? false,
  );

  const initials = group.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isAdmin = group.myRole === "ADMIN";
  function handleJoinGroup() {
    dispatch(joinGroupRequest(group.id));
  }
  return (
    <div className="rounded-[16px] border border-neutral-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-bold text-text-primary">
              {group.name}
            </h3>

            {isAdmin && (
              <span className="shrink-0 text-[11px] font-semibold text-primary-600">
                {groups.admin}
              </span>
            )}
          </div>

          <p className="mt-1 text-[12px] text-text-secondary">
            {group.memberCount}{" "}
            {group.memberCount === 1 ? groups.member : groups.members}
          </p>
        </div>
      </div>

      {group.description && (
        <p className="mt-3 line-clamp-2 text-[13px] leading-5 text-text-secondary">
          {group.description}
        </p>
      )}

      <div className="mt-4">
        {group.isJoined ? (
          <button
            type="button"
            className="w-full rounded-[10px] bg-primary-500 px-4 py-2 text-[13px] font-semibold text-white"
          >
            {groups.openGroup}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleJoinGroup}
            disabled={isJoining}
            className="w-full rounded-[10px] border border-primary-500 px-4 py-2 text-[13px] font-semibold text-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isJoining ? groups.joining : groups.join}
          </button>
        )}
      </div>
    </div>
  );
}

export default GroupCard;
