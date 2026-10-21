import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import type { GroupListProps } from "../types";

import GroupsTabs from "./groupsTabs";
import GroupsGrid from "./groupsGrid";
import CreateGroupDialog from "./createGroupDialog";
import GroupLeaveToast from "./groupLeaveToast";

function GroupsList({
  isCreateGroupOpen,
  onCloseCreateGroups,
  setGroupActiveTab,
  groupsActiveTab,
}: GroupListProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const [showLeaveToast, setShowLeaveToast] = useState(false);
  const [leaveGroupName, setLeaveGroupName] = useState("");

  useEffect(() => {
    const state = location.state;

    if (!state?.showLeaveGroupToast) return;

    setLeaveGroupName(state.groupName ?? "Group");
    setShowLeaveToast(true);

    const timerId = setTimeout(() => {
      setShowLeaveToast(false);
      navigate(location.pathname + location.search, {
        replace: true,
        state: null,
      });
    }, 3000);

    return () => clearTimeout(timerId);
  }, [location, navigate]);

  return (
    <>
      <section className="w-full">
        <div className="flex flex-col gap-5">
          <GroupsTabs
            activeTab={groupsActiveTab}
            onTabChange={setGroupActiveTab}
          />

          <GroupsGrid />
        </div>
      </section>

      <CreateGroupDialog
        open={isCreateGroupOpen}
        onClose={onCloseCreateGroups}
      />

      {showLeaveToast && <GroupLeaveToast groupName={leaveGroupName} />}
    </>
  );
}

export default GroupsList;
