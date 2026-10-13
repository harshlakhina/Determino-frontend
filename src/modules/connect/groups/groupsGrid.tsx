import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import GroupCard from "./groupCard";
import GroupListSkeleton from "../skeleton/groupListSkeleton";
import PendingGroup from "./pendingGroup";
import EmptyGroupsState from "./emptyGroupsState";
import CaughtUp from "@/common/components/caughtUp";

function GroupsGrid() {
  const { getGroupsData, groupsPagination } = useAppSelector(
    (state) => state.connect,
  );

  const { loading, loadMoreLoading, hasMore } = groupsPagination;

  return (
    <>
      {getGroupsData.length === 0 ? (
        loading ? (
          <GroupListSkeleton />
        ) : (
          <EmptyGroupsState />
        )
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {getGroupsData.map((group) =>
            group.isPending ? (
              <PendingGroup key={group.id} />
            ) : (
              <GroupCard key={group.id} group={group} />
            ),
          )}
        </div>
      )}

      {loadMoreLoading && (
        <div className="flex w-full items-center justify-center py-4">
          <Icon
            icon={ICONS.loading}
            className="h-6 w-6 animate-spin text-text-primary"
          />
        </div>
      )}

      {!hasMore && getGroupsData.length > 0 && (
        <CaughtUp
          title="You've explored all groups!"
          description="You've reached the end of the study groups list."
        />
      )}
    </>
  );
}

export default GroupsGrid;
