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
      .toUpperCase() ?? "";

  return (
    <header className="z-10 flex h-[64px] shrink-0 items-center border-b border-neutral-200 bg-white px-3 sm:px-5">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate("/connect")}
        className="mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-neutral-200 transition-colors hover:bg-neutral-300"
        aria-label="Go back"
      >
        <Icon
          icon={ICONS.leftArrow}
          className="h-[17px] w-[17px] text-text-primary"
        />
      </button>

      {/* Group Avatar */}
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[19px] font-black text-white"
        style={{ backgroundColor: groupColor }}
      >
        {initials}
      </div>

      {/* Group Info */}
      <div className="ml-2.5 min-w-0">
        <h1 className="truncate text-[14px] font-semibold leading-4 text-text-primary">
          {group?.name ?? "Group"}
        </h1>

        <p className="mt-0.5 text-[11px] leading-4 text-text-secondary">
          {group?.memberCount ?? 0} members
        </p>
      </div>

      {/* Actions */}
      <div className="ml-auto flex items-center gap-2">
        {/* Search */}
        <button
          type="button"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-neutral-200 transition-colors hover:bg-neutral-300"
          aria-label="Search"
        >
          <Icon
            icon={ICONS.magnifier}
            className="h-[16px] w-[16px] text-text-primary"
          />
        </button>

        <button
          type="button"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-neutral-200 transition-colors hover:bg-neutral-300"
          aria-label="More options"
        >
          <Icon
            icon={ICONS.menuDots}
            className="h-[16px] w-[16px] text-text-primary"
          />
        </button>
      </div>
    </header>
  );
}

export default GroupChatHeader;
