import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";

const GROUP_COLOR_MAP = {
  PURPLE: "#6658E8",
  GREEN: "#4FC487",
  CORAL: "#F05F5F",
  AMBER: "#F2B24F",
  BLUE: "#4C9BE8",
} as const;

type GroupColor = keyof typeof GROUP_COLOR_MAP;

type Group = {
  id: string;
  name?: string;
  memberCount?: number;
  color?: GroupColor;
};

interface GroupChatHeaderProps {
  group?: Group;
}

function GroupChatHeader({ group }: GroupChatHeaderProps) {
  const navigate = useNavigate();

  const groupColor = GROUP_COLOR_MAP[group?.color ?? "PURPLE"];

  const initials =
    group?.name
      ?.trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "G";

  return (
    <header className="flex h-14 shrink-0 items-center border-b border-gray-200 bg-white px-2.5 sm:px-4">
      {/* Back */}
      <button
        type="button"
        onClick={() => navigate("/connect?tab=Study Groups")}
        aria-label="Go back"
        className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-600 transition hover:bg-gray-100 active:scale-95 sm:h-9 sm:w-9"
      >
        <Icon icon={ICONS.leftArrow} className="h-4 w-4" />
      </button>

      {/* Avatar */}
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-xs font-bold text-white sm:h-10 sm:w-10"
        style={{ backgroundColor: groupColor }}
      >
        {initials}
      </div>

      {/* Group info */}
      <div className="ml-2 min-w-0">
        <h1 className="max-w-[150px] truncate text-[13px] font-semibold leading-4 text-gray-900 sm:max-w-[280px]">
          {group?.name ?? "Group"}
        </h1>

        <p className="text-[9px] leading-3 text-gray-400 sm:text-[10px]">
          {group?.memberCount ?? 0} members
        </p>
      </div>

      {/* Actions */}
      <div className="ml-auto flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          aria-label="Search"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700 sm:h-9 sm:w-9"
        >
          <Icon icon={ICONS.magnifier} className="h-[15px] w-[15px]" />
        </button>

        <button
          type="button"
          aria-label="More options"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700 sm:h-9 sm:w-9"
        >
          <Icon icon={ICONS.menuDots} className="h-[15px] w-[15px]" />
        </button>
      </div>
    </header>
  );
}

export default GroupChatHeader;
