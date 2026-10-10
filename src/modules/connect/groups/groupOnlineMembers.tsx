import { Icon } from "@iconify/react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import GroupOnlineMembersSkeleton from "../skeleton/GroupOnlineMembersSkeleton";
import { clearActiveGroupMembersState } from "../slice";
import { useEffect } from "react";

function getInitials(firstName: string, lastName: string) {
  return `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();
}

function GroupOnlineMembers() {
  const dispatch = useAppDispatch();

  const { getActiveGroupMembersData, getActiveGroupMembersLoading } =
    useAppSelector((state) => state.connect);

  useEffect(() => {
    return () => {
      dispatch(clearActiveGroupMembersState());
    };
  }, [dispatch]);

  if (getActiveGroupMembersData === null || getActiveGroupMembersLoading) {
    return <GroupOnlineMembersSkeleton />;
  }

  const onlineMembers = getActiveGroupMembersData ?? [];

  return (
    <aside className="hidden w-[300px] shrink-0 border-l border-gray-200 bg-white lg:flex lg:flex-col xl:w-[320px]">
      {/* Header */}
      <div className="flex h-14 shrink-0 items-center border-b border-gray-100 px-4">
        <div>
          <h2 className="text-[12px] font-bold tracking-wide text-gray-500">
            ONLINE
            <span className="mx-1">—</span>
            <span className="text-gray-700">{onlineMembers.length}</span>
          </h2>

          <p className="mt-0.5 text-[9px] text-gray-400">
            People active in this group
          </p>
        </div>
      </div>

      {/* Users */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2.5">
        <div className="space-y-0.5">
          {onlineMembers.map((user) => {
            const fullName = `${user.firstName} ${user.lastName}`;

            return (
              <div
                key={user.id}
                className="group flex items-center gap-3 rounded-lg px-2.5 py-2 transition hover:bg-gray-50"
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={fullName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7167ED] text-[10px] font-semibold text-white">
                      {getInitials(user.firstName, user.lastName)}
                    </div>
                  )}

                  {/* Online indicator */}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500" />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-gray-900">
                    {fullName}
                  </p>

                  <p className="mt-0.5 text-[10px] text-gray-400">
                    {user.role}
                  </p>
                </div>

                {/* Status */}
                <Icon
                  icon="mdi:circle"
                  className="h-1.5 w-1.5 shrink-0 text-green-500 opacity-0 transition group-hover:opacity-100"
                />
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

export default GroupOnlineMembers;
