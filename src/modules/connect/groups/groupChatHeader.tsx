import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import { clearLeaveGroupState, leaveGroupRequest } from "../slice";
import type { GroupChatHeaderProps, GroupColor } from "../types";

const GROUP_COLOR_MAP: Record<GroupColor, string> = {
  PURPLE: "#6658E8",
  GREEN: "#4FC487",
  CORAL: "#F05F5F",
  AMBER: "#F2B24F",
  BLUE: "#4C9BE8",
};

function GroupChatHeader({ group, onViewMembers }: GroupChatHeaderProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { leaveGroupLoading, leaveGroupSuccess } = useAppSelector(
    (state) => state.connect,
  );

  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const groupColor = GROUP_COLOR_MAP[group?.color ?? "PURPLE"];

  const initials =
    group?.name
      ?.trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "G";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!leaveGroupSuccess) return;

    const groupName = group?.name ?? "Group";

    dispatch(clearLeaveGroupState());

    navigate("/connect?tab=Study Groups", {
      state: {
        showLeaveGroupToast: true,
        groupName,
      },
    });
  }, [leaveGroupSuccess, navigate, dispatch, group?.name]);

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
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[19px] font-black text-white"
        style={{ backgroundColor: groupColor }}
      >
        {initials}
      </div>

      {/* Group Info */}
      <div className="ml-2 min-w-0">
        <h1 className="max-w-[150px] truncate text-[13px] font-bold leading-4 text-gray-900 sm:max-w-[280px]">
          {group?.name ?? "Group"}
        </h1>

        <p className="text-[9px] leading-3 text-gray-400 sm:text-[10px]">
          {group?.memberCount ?? 0} members
        </p>
      </div>

      {/* Actions */}
      <div className="ml-auto flex shrink-0 items-center gap-0.5">
        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700 sm:h-9 sm:w-9"
        >
          <Icon icon={ICONS.magnifier} className="h-[15px] w-[15px]" />
        </button>

        {/* More Options */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label="More options"
            aria-expanded={isMoreOpen}
            disabled={leaveGroupLoading}
            onClick={() => setIsMoreOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:w-9"
          >
            <Icon icon={ICONS.menuDots} className="h-[15px] w-[15px]" />
          </button>

          {/* More Options Menu */}
          {isMoreOpen && (
            <div className="absolute right-0 top-11 z-50 w-52 overflow-hidden rounded-2xl border border-gray-100 bg-white p-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.12)]">
              {/* View Members */}
              <button
                type="button"
                onClick={() => {
                  setIsMoreOpen(false);
                  onViewMembers();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition hover:bg-gray-50"
              >
                <Icon
                  icon={ICONS.viewMembers}
                  className="h-[18px] w-[18px] shrink-0 text-gray-600"
                />

                <span className="text-[13px] font-medium text-gray-800">
                  View Members
                </span>
              </button>

              {/* Mute Notifications */}
              <button
                type="button"
                onClick={() => setIsMoreOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition hover:bg-gray-50"
              >
                <Icon
                  icon={ICONS.muteNotifications}
                  className="h-[18px] w-[18px] shrink-0 text-gray-600"
                />

                <span className="text-[13px] font-medium text-gray-800">
                  Mute Notifications
                </span>
              </button>

              {/* Divider */}
              <div className="my-1 h-px bg-gray-100" />

              {/* Leave Group */}
              <button
                type="button"
                disabled={leaveGroupLoading}
                onClick={() => {
                  if (!group?.id || leaveGroupLoading) return;

                  dispatch(leaveGroupRequest(group.id));
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon
                  icon={ICONS.leaveGroup}
                  className="h-[18px] w-[18px] shrink-0 text-red-500"
                />

                <span className="text-[13px] font-medium text-red-500">
                  {leaveGroupLoading ? "Leaving..." : "Leave Group"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default GroupChatHeader;
