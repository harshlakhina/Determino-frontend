import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";

import type { GroupCardProps } from "../types";
import { joinGroupRequest } from "../slice";

const GROUP_COLOR_MAP = {
  PURPLE: "#6658E8",
  GREEN: "#4FC487",
  CORAL: "#F05F5F",
  AMBER: "#F2B24F",
  BLUE: "#4C9BE8",
} as const;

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

  const groupColor = GROUP_COLOR_MAP[group.color];

  const isAdmin = group.myRole === "ADMIN";

  function handleJoinGroup() {
    dispatch(joinGroupRequest(group.id));
  }

  return (
    <div className="rounded-[16px] border border-neutral-200 bg-white p-4">
      <div className="flex items-start gap-3">
        {/* Dynamic Group Avatar */}
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: groupColor }}
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-bold text-text-primary">
              {group.name}
            </h3>

            {isAdmin && (
              <span
                className="shrink-0 text-[11px] font-semibold"
                style={{ color: groupColor }}
              >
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
            className="w-full rounded-[10px] px-4 py-2 text-[13px] font-semibold text-white"
            style={{ backgroundColor: groupColor }}
          >
            {groups.openGroup}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleJoinGroup}
            disabled={isJoining}
            className="w-full rounded-[10px] border px-4 py-2 text-[13px] font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              borderColor: groupColor,
              color: groupColor,
            }}
          >
            {isJoining ? groups.joining : groups.join}
          </button>
        )}
      </div>
    </div>
  );
}

export default GroupCard;
