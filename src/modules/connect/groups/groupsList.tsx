import { useState } from "react";
import type { GroupListProps, GroupTab } from "../types";
import GroupsTabs from "./groupsTabs";
import GroupsGrid from "./groupsGrid";
import CreateGroupDialog from "./createGroupDialog";

function GroupsList({
  isCreateGroupOpen,
  onCloseCreateGroups,
}: GroupListProps) {
  const [activeTab, setActiveTab] = useState<GroupTab>("my-groups");

  return (
    <>
      <section className="w-full">
        <div className="flex flex-col gap-5">
          <GroupsTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <GroupsGrid />
        </div>
      </section>

      <CreateGroupDialog
        open={isCreateGroupOpen}
        onClose={onCloseCreateGroups}
      />
    </>
  );
}

export default GroupsList;
