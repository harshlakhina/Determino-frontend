import { useState } from "react";
import ConnectHeader from "./connectHeader";
import ConnectTabs from "./connectTabs";
import { StudyGroups, ActiveStudyRooms, TrendingTopics } from "./sidebar";
import { STRINGS } from "@/common/constants/string";

function ConnectLayout() {
  const [activeMainTab, setActiveMainTab] = useState<string>(
    STRINGS.connect.tabs.posts,
  );

  const isFullWidthTab =
    activeMainTab === STRINGS.connect.tabs.questions ||
    activeMainTab === STRINGS.connect.tabs.groups ||
    activeMainTab === STRINGS.connect.tabs.studyRooms;

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 px-4 py-2">
        <ConnectHeader />
      </header>

      {/* Main Content */}
      <main className="min-h-0 flex-1 overflow-hidden px-4">
        <div
          className={`grid h-full min-h-0 w-full gap-6 ${
            isFullWidthTab
              ? "grid-cols-1"
              : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px]"
          }`}
        >
          {/* Main Content */}
          <section
            id="connect-feed-scroll"
            className="min-h-0 min-w-0 overflow-y-auto overscroll-contain pb-28 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ConnectTabs
              activeMainTab={activeMainTab}
              setActiveMainTab={setActiveMainTab}
            />
          </section>

          {/* Sidebar - Posts Only */}
          {!isFullWidthTab && (
            <aside className="hidden min-h-0 min-w-0 lg:block">
              <div className="h-full min-h-0 space-y-4 overflow-y-auto overscroll-contain pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <StudyGroups />
                <ActiveStudyRooms />
                <TrendingTopics />
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}

export default ConnectLayout;
