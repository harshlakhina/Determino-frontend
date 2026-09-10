import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";

import type { GroupCardProps } from "../types";
import { joinGroupRequest } from "../slice";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const GROUP_COLOR_MAP = {
  PURPLE: "#6658E8",
  GREEN: "#4FC487",
  CORAL: "#F05F5F",
  AMBER: "#F2B24F",
  BLUE: "#4C9BE8",
} as const;

function GroupCard({ group }: GroupCardProps) {
  const [showJoinAnimation, setShowJoinAnimation] = useState(false);
  const wasJoined = useRef(group.isJoined);
  const { groups } = STRINGS.connect;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const isJoining = useAppSelector(
    (state) => state.connect.joinGroupLoading[group.id] ?? false,
  );

  const initials = group.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const groupColor = GROUP_COLOR_MAP[group.color];

  const isAdmin = group.myRole === "ADMIN";

  function handleJoinGroup() {
    dispatch(joinGroupRequest(group.id));
  }

  function handleOpenGroup() {
    navigate(`/connect/groups/${group.id}`);
  }

  useEffect(() => {
    const justJoined = !wasJoined.current && group.isJoined;

    if (justJoined) {
      setShowJoinAnimation(true);

      const timer = setTimeout(() => {
        setShowJoinAnimation(false);
      }, 1000);

      return () => clearTimeout(timer);
    }

    wasJoined.current = group.isJoined;
  }, [group.isJoined]);

  return (
    <div
      onClick={group.isJoined ? handleOpenGroup : undefined}
      className={`relative flex min-h-[180px] flex-col rounded-[16px] border border-neutral-400 bg-white p-4 transition-all duration-200 hover:border-primary-400 ${
        group.isJoined ? "cursor-pointer" : ""
      } ${
        showJoinAnimation
          ? "animate-pulse border-primary-500 ring-2 ring-primary-200"
          : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        {/* Group Avatar */}
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-[19px] font-black text-white"
          style={{ backgroundColor: groupColor }}
        >
          {initials}
        </div>

        {/* Group Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-bold leading-5 text-text-primary">
              {group.name}
            </h3>

            {isAdmin && (
              <span className="shrink-0 rounded-full bg-[#FFF3DD] px-2.5 py-1 text-[10px] font-bold leading-none text-[#C47A00]">
                {groups.admin}
              </span>
            )}
          </div>

          <div className="flex gap-2 items-center">
            <p className="mt-1 text-[12px] text-text-secondary">
              {group.memberCount}{" "}
              {group.memberCount === 1 ? groups.member : groups.members}
            </p>
            {showJoinAnimation && (
              <span className="pointer-events-none animate-bounce text-[14px] font-bold text-primary-500">
                +You
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      {group.description && (
        <p className="mt-3 line-clamp-2 text-[13px] leading-5 text-text-secondary">
          {group.description}
        </p>
      )}

      {/* Bottom */}
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        {/* Member Circles */}
        <div className="flex items-center">
          <div
            className="h-7 w-7 rounded-full border-2 border-white"
            style={{ backgroundColor: groupColor }}
          />

          <div
            className="-ml-2 h-7 w-7 rounded-full border-2 border-white"
            style={{
              backgroundColor:
                group.color === "PURPLE"
                  ? "#F05F5F"
                  : group.color === "GREEN"
                    ? "#6658E8"
                    : "#4FC487",
            }}
          />

          <div
            className="-ml-2 h-7 w-7 rounded-full border-2 border-white"
            style={{
              backgroundColor:
                group.color === "BLUE"
                  ? "#F2B24F"
                  : group.color === "AMBER"
                    ? "#4C9BE8"
                    : "#F2B24F",
            }}
          />
        </div>

        {/* Action Button */}
        {group.isJoined ? (
          <button
            type="button"
            onClick={handleOpenGroup}
            className="rounded-[10px] bg-primary-500 px-5 py-2 text-[13px] font-semibold text-white"
          >
            {groups.openGroup}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleJoinGroup}
            disabled={isJoining}
            className="flex h-9 min-w-[90px] items-center justify-center gap-2 rounded-[10px] border border-primary-500 bg-white px-5 text-[15px] font-semibold text-primary-500 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isJoining ? (
              <>
                <Icon
                  icon={ICONS.loading}
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                <span>{groups.joining}</span>
              </>
            ) : (
              groups.join
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default GroupCard;
