import { useParams } from "react-router-dom";

import { useAppSelector } from "@/common/hooks/reduxHooks";
import GroupChatHeader from "./groupChatHeader";
import ChatMessages from "./chatMessages";
import ChatInput from "./chatInput";

function GroupChatPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const group = useAppSelector((state) =>
    state.connect.getGroupsData.find((item) => item.id === groupId),
  );

  return (
    <div className="flex h-screen min-h-0 flex-col overflow-hidden bg-white">
      <GroupChatHeader group={group} />

      <main className="min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full min-h-0 flex-col">
          <ChatMessages />

          <ChatInput />
        </div>
      </main>
    </div>
  );
}

export default GroupChatPage;
