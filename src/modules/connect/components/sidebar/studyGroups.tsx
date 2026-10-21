import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { useNavigate } from "react-router-dom";
import { joinTrendingGroupRequest } from "../../slice";

function StudyGroups() {
  const { studyGroups } = STRINGS.connect;
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const getTrendingGroupsLoading = useAppSelector(
    (state) => state.connect.getTrendingGroupsLoading,
  );

  const getTrendingGroups = useAppSelector(
    (state) => state.connect.getTrendingGroups,
  );

  const joinTrendingGroupLoading = useAppSelector(
    (state) => state.connect.joinTrendingGroupLoading,
  );

  const joinedTrendingGroupIds = useAppSelector(
    (state) => state.connect.joinedTrendingGroupIds,
  );

  return (
    <section className="rounded-xl border border-border-default bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {studyGroups.title}
        </h2>

        {getTrendingGroups.length > 0 && (
          <button
            className="text-[12px] font-semibold text-primary-600"
            onClick={() => navigate("/connect?tab=Study Groups")}
          >
            {studyGroups.viewAll}
          </button>
        )}
      </div>

      <div className="mt-5 space-y-5">
        {getTrendingGroupsLoading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center justify-between gap-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 rounded-lg bg-gray-200" />

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-3 w-32 rounded bg-gray-200" />
                  <div className="h-2.5 w-20 rounded bg-gray-200" />
                  <div className="h-2.5 w-16 rounded bg-gray-200" />
                </div>
              </div>

              <div className="h-8 w-16 shrink-0 rounded-lg bg-gray-200" />
            </div>
          ))
        ) : getTrendingGroups.length > 0 ? (
          getTrendingGroups.map((group) => {
            return (
              <div
                key={group.id}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                    <Icon
                      icon={ICONS.usersGroup}
                      className="text-[21px] text-primary-600"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-[12px] font-bold text-text-primary">
                      {group.name}
                    </h3>

                    <p className="mt-1 text-[11px] text-text-secondary">
                      {group.memberCount} members
                    </p>

                    <p className="mt-1 line-clamp-2 text-[10px] text-text-secondary">
                      {group.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={
                    joinTrendingGroupLoading[group.id] ||
                    joinedTrendingGroupIds.includes(group.id)
                  }
                  onClick={() => dispatch(joinTrendingGroupRequest(group.id))}
                  className={`shrink-0 rounded-lg border px-4 py-2 text-[11px] font-semibold transition-colors ${
                    joinedTrendingGroupIds.includes(group.id)
                      ? "border-green-200 bg-green-50 text-green-600 cursor-not-allowed"
                      : "border-primary-300 text-primary-600 hover:bg-primary-50"
                  }`}
                >
                  {joinedTrendingGroupIds.includes(group.id)
                    ? "Joined ✓"
                    : "Join"}
                </button>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50">
              <Icon
                icon={ICONS.usersGroupDuotone}
                className="text-md text-primary-600"
              />
            </div>

            <h3 className="mt-4 text-sm font-bold text-text-primary">
              No study groups yet
            </h3>

            <p className="mt-2 max-w-[240px] text-xs leading-5 text-text-secondary">
              Find your study squad! Join a group to share ideas, stay
              motivated, and prepare together.
            </p>

            <button
              type="button"
              onClick={() => navigate("/connect?tab=Study Groups")}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-700"
            >
              Explore groups
              <Icon icon={ICONS.arrowRightSolid} className="text-sm" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default StudyGroups;
